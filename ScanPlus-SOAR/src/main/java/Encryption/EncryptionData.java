package Encryption;

import java.io.*;
import java.util.HashMap;
import java.util.regex.Pattern;
import javax.crypto.Cipher;
import javax.crypto.spec.SecretKeySpec;
import org.apache.commons.codec.binary.Base64;

/**
 *
 * @author Velox
 */
public class EncryptionData {

    static String secretKey = "XMzDdG4D03CKm2IxIWQw7g==";

    public static String symmetricDecrypt(String text) {
        Cipher cipher = null;
        String encryptedString = null;
        byte[] encryptText = null;
        byte[] raw = null;
        SecretKeySpec skeySpec = null;
        try {
            raw = Base64.decodeBase64(EncryptionData.secretKey);
            skeySpec = new SecretKeySpec(raw, "AES");
            encryptText = Base64.decodeBase64(text);
            cipher = Cipher.getInstance("AES");
            cipher.init(Cipher.DECRYPT_MODE, skeySpec);
            encryptedString = new String(cipher.doFinal(encryptText));

        } catch (Exception e) {
            System.out.println("this error -> " + e);
            return "Error";
        }
        return encryptedString;


    }

    public static String symmetricEncrypt(String text) {
        byte[] raw = null;
        String encryptedString = null;
        SecretKeySpec skeySpec;
        byte[] encryptText = null;
        encryptText = text.getBytes();
        Cipher cipher = null;
        try {
            raw = Base64.decodeBase64(EncryptionData.secretKey);
            skeySpec = new SecretKeySpec(raw, "AES");
            cipher = Cipher.getInstance("AES");
            cipher.init(Cipher.ENCRYPT_MODE, skeySpec);
            encryptedString = Base64.encodeBase64String(cipher.doFinal(encryptText));
        } catch (Exception e) {
            System.out.println("this error -> " + e);
            return "Error";
        }
        return encryptedString;
    }

}
