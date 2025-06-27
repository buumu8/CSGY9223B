# Network Interception

## Burp Suite

on burp: proxy settings > bind to port 8080 for all interfaces
on android: set proxy to your windows machine ip address port 8080

## Convert SSL Certificate format (for older android)

`opnssl x509 -inform DER -in cacert.der -out cacert.pem`
