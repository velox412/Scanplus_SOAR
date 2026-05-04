/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */
package Encryption;

/**
 *
 * @author hp
 */
import java.io.*;

import javax.crypto.Cipher;
import javax.crypto.CipherInputStream;
import javax.crypto.CipherOutputStream;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;

public class AESEncryptor {

    public String encrypt(String input_filepath) throws Exception {

        //   FileInputStream inFile = new FileInputStream(input_filepath);
        File f = new File(input_filepath);
        String filename = f.getName();
       // String a = filename.substring(0, filename.lastIndexOf("."));
        // String b = filename.substring(filename.lastIndexOf("."));
        // System.out.println("a:" + a);
        //  System.out.println("b:" + b);

      //  String output_filename = a.concat("_encrypt").concat(b);
        // System.out.println("encrypt filename:" + output_filename);
        try {
            File file = new File("C:\\VeloxDataEnc\\");
            if (!file.exists()) {
                if (file.mkdir()) {
                    System.out.println("Directory is created!");
                } else {
                    System.out.println("Failed to create directory!");
                }
            }
        } catch (Exception e) {
        }
        String encrypt_file_path = "C:\\VeloxDataEnc\\" + filename;

        KeyGenerator keyGen = KeyGenerator.getInstance("AES");
        keyGen.init(256);  //using AES-256
        SecretKey key = keyGen.generateKey();  //generating key
        Cipher aesCipher = Cipher.getInstance("AES");  //getting cipher for AES
        aesCipher.init(Cipher.ENCRYPT_MODE, key);  //initializing cipher for encryption with key

        //creating file output stream to write to file
        try (FileOutputStream fos = new FileOutputStream(encrypt_file_path)) {
            //creating object output stream to write objects to file
            ObjectOutputStream oos = new ObjectOutputStream(fos);
            oos.writeObject(key);  //saving key to file for use during decryption

            //creating file input stream to read contents for encryption
            try (FileInputStream fis = new FileInputStream(input_filepath)) {
                //creating cipher output stream to write encrypted contents
                try (CipherOutputStream cos = new CipherOutputStream(fos, aesCipher)) {
                    int read;
                    byte buf[] = new byte[4096];
                    while ((read = fis.read(buf)) != -1) //reading from file
                    {
                        cos.write(buf, 0, read);  //encrypting and writing to file
                    }
                    try {

                        if (cos != null);
                        {
                            cos.close();
                        }

                    } catch (Exception e) {
                        System.out.println("Exception:" + e);
                    }
                }
                try {

                    if (fis != null);
                    {
                        fis.close();
                    }

                } catch (Exception e) {
                    System.out.println("Exception:" + e);
                }
            }

            try {

                if (fos != null);
                {
                    fos.close();
                }

            } catch (Exception e) {
                System.out.println("Exception:" + e);
            }
        }

        return encrypt_file_path;

    }

    public String decrypt(String fname) throws Exception {
        SecretKey key = null;

        //creating file input stream to read from file
        try (FileInputStream fis = new FileInputStream(fname)) {
            //creating object input stream to read objects from file
            ObjectInputStream ois = new ObjectInputStream(fis);
            key = (SecretKey) ois.readObject();  //reading key used for encryption

            Cipher aesCipher = Cipher.getInstance("AES");  //getting cipher for AES
            aesCipher.init(Cipher.DECRYPT_MODE, key);  //initializing cipher for decryption with key
            //creating file output stream to write back original contents
            try (FileOutputStream fos = new FileOutputStream("F:\\DTL\\ispack4.exe")) {
                //creating cipher input stream to read encrypted contents
                try (CipherInputStream cis = new CipherInputStream(fis, aesCipher)) {
                    int read;
                    byte buf[] = new byte[4096];
                    while ((read = cis.read(buf)) != -1) //reading from file
                    {
                        fos.write(buf, 0, read);  //decrypting and writing to file
                    }
                }
            }
        }

        return null;

    }

    public static void main(String[] args) throws Exception {
        AESEncryptor obj = new AESEncryptor();
        obj.encrypt("F:\\DTL\\ispack.exe");
        obj.decrypt("F:\\DTL\\ispack2.exe");
    }
}
