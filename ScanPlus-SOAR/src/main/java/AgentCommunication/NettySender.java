package AgentCommunication;


import io.netty.bootstrap.Bootstrap;
import io.netty.channel.Channel;
import io.netty.channel.ChannelFuture;
import io.netty.channel.ChannelInitializer;
import io.netty.channel.ChannelOption;
import io.netty.channel.EventLoopGroup;
import io.netty.channel.nio.NioEventLoopGroup;
import io.netty.channel.socket.nio.NioSocketChannel;
import io.netty.handler.codec.serialization.ClassResolvers;
import io.netty.handler.codec.serialization.ObjectDecoder;
import io.netty.handler.codec.serialization.ObjectEncoder;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.zip.GZIPOutputStream;

import org.json.JSONObject;

public class NettySender implements Runnable {

   // ElasticConnection ElasticConnection = new ElasticConnection();
    ChannelFuture f;
    static NettySender nettySender = null;

    private NettySender() {
    }

    public static NettySender getInstance() {
        if (nettySender == null) {
            nettySender = new NettySender();
        }

        return nettySender;
    }

    @Override
    public void run() {
        System.out.println("NettySender start");
    }

    public void sendData(String data) {
       // String status = "transfer";

        //    ElasticConnection.getConnection().update(updateRequest, RequestOptions.DEFAULT);
//        if (f.channel().isActive()) {
        if (f != null) {
            try {
               // System.out.println("Netty Data=" + data);
                f.channel().writeAndFlush(compress(data));

              
               f.channel().closeFuture().sync();
            } catch (Exception ex) {
                Logger.getLogger(NettySender.class.getName()).log(Level.SEVERE, null, ex);
            }
        } else {
            createConnection(data);
        }
    }

    private void createConnection(String data) {
        if (AppData1.LOGGER_IPADDRESS == null) {
            Parameter1 param = new Parameter1();
            param.paramLoad();
        }
        int port = Integer.parseInt(AppData1.LOGGER_PORT);
        EventLoopGroup group = new NioEventLoopGroup();
        try {
            Bootstrap b = new Bootstrap();
            b.group(group).channel(NioSocketChannel.class).option(ChannelOption.TCP_NODELAY, true).handler(new ChannelInitializer<Channel>() {

                @Override
                protected void initChannel(Channel ch) throws Exception {
                    ch.pipeline().addLast(new ObjectEncoder());
                    ch.pipeline().addLast(new ObjectDecoder(ClassResolvers.weakCachingConcurrentResolver(null)));
                    ch.pipeline().addLast(new SenderHandler());
                }
            });
            f = b.connect(AppData1.LOGGER_IPADDRESS, port).sync();
            f.channel().writeAndFlush(compress(data));
            f.channel().closeFuture().sync();

        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            group.shutdownGracefully();
        }
    }

    public static byte[] compress(final String str) {
        GZIPOutputStream gzip = null;
        try {
            if ((str == null) || (str.length() == 0)) {
                return null;
            }
            ByteArrayOutputStream obj = new ByteArrayOutputStream();
            gzip = new GZIPOutputStream(obj);
            gzip.write(str.getBytes("UTF-8"));
            gzip.flush();
            gzip.close();
            return obj.toByteArray();
        } catch (IOException ex) {
            Logger.getLogger(NettySender.class.getName()).log(Level.SEVERE, null, ex);
        } finally {
            try {
                gzip.close();
            } catch (IOException ex) {
                Logger.getLogger(NettySender.class.getName()).log(Level.SEVERE, null, ex);
            }
        }
        return null;
    }

    public void sendData(String data, String documentId) {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }

    public void sendData(JSONObject jobj) {
        throw new UnsupportedOperationException("Not supported yet."); //To change body of generated methods, choose Tools | Templates.
    }
}