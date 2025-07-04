# aLTEr

- Encryption and Integrity Protection is not provided to 4G on the user plain traffic
- There is only encryption that being done, no integrity protection
- relay has been setup -> the client won't aware this!
- It's not breaking KENB
- Counter (CTR) mode for AES
    - nonce = IV
    - encoder: nonce + key > AES > r0 xor m0 = c0 for each block
    - decoder: reverse
- Adversary learns about the DNS address of operator
    - The DNS address is provided to all mobiles when the mobile attaches
    - Adversary know m0
- Adversary knows the location of the destionation IP address in radio packet
    - The packet header format is well-known. PDCP headers followed by IP headers
- Adversary knows the malicious DNS server IP address
- -> Adversary changes the destionation IP@ in uplink
- IPv4 Packet Header
    - when destionation IP address changes, checksum needs to be right
- There is also UDP checksum

Read the paper and answer the following two questions in the Quiz section "Bonus aLTEr Attack"

-> Uplink
Q1: Explain how the authors propose to compensate for the changes to the destination IP@ in traffic from UE to DNS server (eg. which field in the IP header is modified, if any)
- A. IP Header Checksum
- B. UDP Checksum

-> Downlink
Q2: Explain how the authors propose to compensate for the changes to the source IP@ in traffic from (malicious) DNS server to the UE (eg. which field in the IP header is modified, if any)
- A. IP Header Checksum
- B. UDP Checksum