"""One-use signing key lives only in this process. Transfer only ApexGP.crt."""
from pathlib import Path
from ipaddress import ip_address
from datetime import datetime, timezone, timedelta
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization as ser
from cryptography.hazmat.primitives.asymmetric import ec
import os,sys
os.umask(0o077)
ip=ip_address(sys.argv[1])
folder=Path.home()/'.local/share/apex-gp'
folder.mkdir(parents=True,exist_ok=True)
if (folder/'server.key').exists(): sys.exit('Existing key: keep the current certificate.')
now=datetime.now(timezone.utc)
def name(label):
    return x509.Name([x509.NameAttribute(x509.NameOID.COMMON_NAME,label)])
issuer=name('Apex GP LAN '+str(ip))
signer=ec.generate_private_key(ec.SECP256R1())
server=ec.generate_private_key(ec.SECP256R1())
def builder(key,subject,ca):
    return (x509.CertificateBuilder().subject_name(subject).issuer_name(issuer)
            .public_key(key.public_key()).serial_number(x509.random_serial_number())
            .not_valid_before(now-timedelta(days=1)).not_valid_after(now+timedelta(days=180))
            .add_extension(x509.BasicConstraints(ca,0 if ca else None),True)
            .add_extension(x509.KeyUsage(True,False,False,False,False,ca,ca,False,False),True)
            .add_extension(x509.SubjectKeyIdentifier.from_public_key(key.public_key()),False)
            .add_extension(x509.AuthorityKeyIdentifier.from_issuer_public_key(signer.public_key()),False))
root=builder(signer,issuer,True).sign(signer,hashes.SHA256())
leaf=(builder(server,name(str(ip)),False)
      .add_extension(x509.SubjectAlternativeName([x509.IPAddress(ip)]),False)
      .add_extension(x509.ExtendedKeyUsage([x509.ExtendedKeyUsageOID.SERVER_AUTH]),False)
      .sign(signer,hashes.SHA256()))
(folder/'server.key').write_bytes(server.private_bytes(ser.Encoding.PEM,ser.PrivateFormat.PKCS8,ser.NoEncryption()))
(folder/'server.pem').write_bytes(leaf.public_bytes(ser.Encoding.PEM))
Path('ApexGP.crt').write_bytes(root.public_bytes(ser.Encoding.PEM))
