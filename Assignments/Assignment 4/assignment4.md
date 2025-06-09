# Assignment 4

- Between eNB and MME
  - interfaces: S1-C or S1-MME
  - protocol: S1AP
- Between MME and HSS
  - interface: S6a
  - protocol: Diameter
- Between PGW and PCRF

  - interface: Gx
  - protocol: Diameter

- UE: 10.90.10.1
- MME: 10.201.150.41

## Questions

1. Message 7: "Attach request". or "Initial UE Message", UE sends IMSI to MME
    - S1 Application Protocol > S1AP-PDU: initiatingMessage > value > InitialUEMessage > protocolIEs > Item 1: id-NAS-PDU > ProtocolIE-Field > value > Non-Access-Stratum (NAS) PDU > EPS mobile Identity  > Type of identity: IMSI (1)
    - Association IMSI: 910540000001000
        - Mobile Country Code (MCC): Unassigned (910)
        - Mobile Network Code (MNC): Unknown (540)
2. Message 8/9: MME request for authentication to HSS/AUC
    - Message 8: Authentication Request
        - AVP: Visited-PLMN-Id(1407)
            - Mobile Country Code (MCC): Unassigned (910)
            - Mobile Network Code (MNC): Unknown (54)
    - Message 9: Authentication REsponses: There are 4 components of Authentication Vector (AV)
        - Authentication-Info > E-UTRAN-Vector
            - AVP: RAND(1447) = 93a57ef90cb760ee42491eeb51092138
            - AVP: XRES(1448) = 20b431c2db641058
            - AVP: AUTN(1449) = 72a1f200c0b4800048f3a0375f50c8c0
            - AVP: KASME(1450) = 25afe8d8a8885fe46bef45d64ce8794010adcc55096bd548a9bdfa485afd5efa
3. Message 10/11: MME sends RAND and AUTN to the UE.
    - If the UE tries to verify the AUTN token and finds out that the token is incorrect. This happens because HSS does not have a sync value corresponding to that in the sim card. The UE sends an "authentication failure parameter". What is the four letter acronym of the failure parameter? 
    - AUTS: Authentication Synchronization Token.
4. Message 12/13/14/15
    - In message 12, MME forwards AUTS to HSS
    - In message 13, HSS provides new AV(Authentication Vector) to MME
        - RAND(1447): edfa21d094384c7637f312b7946e5efb
        - XRES(1448): fc4f1f2a33220822
        - AUTN(1449): 5f77e68b50db8000fc279e2589039499
        - KASME(1450): af0331387e7df36d97189bb413985b283ecbc7062734d729ecddb2b93e30ea30
    - In message 14, MME send RAND and AUTN to the UE
    - In message 15, UE verify by compute RES from RAND and AUTN, this value should be equal to XRES (which is unknown by UE) and response back to MME
        - Item 2: id-NAS-PDU > value > Authentication response parameter
            - RES: fc4f1f2a33220822
5. Message 16/17 
    - In message 16: MME performs security mode command
        - This is to setup security for the NAS message (Non-Access Stratum) 
        - NAS: Non-Access Stratum is a layer that handles control plane signaling between UE and MME
        - The security mode command is the first NAS message that is integrity protected; however, this is not encrypted.
        - The encryption begins after a Security Mode Complete message and security activation is complete.
        - Item 2: id-NAS-PDU > ProtocolIE-Field > value > Non-Access-Stratum (NAS)PDU
        - Security header type: 0011 .... = Integrity protected with new EPS security contect
        - Security header type: 0000 .... = Plain NAS message, not security protected
        - NAS security algorithms 
            - Type of ciphering algorithm: EEA0 (null ciphering algorithm) (0)
            - Type of integrity protection algorithm: 128-EIA1 (1)
    - In message 17: UE response with Security mode complete
6. Message 19 (Authorization Information)
    - AMBR: Aggregate Maximum Bit Rate
    - AVP: Subscription-Data(1400) > Subscription-Data > AVP: AMBR(1435) > AMBR
    - AMBR uplink (516 Max-Requested-Bandwidth-UL): 1048576000
    - AMBR downlink (515 Max-Requested-Bandwidth-DL): 1048576000
7. Message 28: attack accept
    - two message combines into one
    - S1AP-PDU > InitialContextSetupRequest > Item 3: id-E-RABToBeSetupListCtxtSUReq (24) > value > Item 0 > ProtocolIE-SingleContainer > value > E-RABToBeSetupItemCtxtSUReq > Non-access Stratum PDU > EPS mobile identity - GUTI
        - M-TMSI: 4160751156 (0xf80000634)
    - Item 5: id-SecurityKey
        - SecurityKey: eb5c23bc9a7c037cbc17af0eade48b9772639369a1dcc59c9bcba6eb90389c50 (bit length 256)