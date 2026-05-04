/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package AgentCommunication;

import io.netty.bootstrap.Bootstrap;
import io.netty.buffer.ByteBuf;
import io.netty.channel.Channel;
import io.netty.channel.ChannelHandlerContext;
import io.netty.channel.ChannelInitializer;
import io.netty.channel.ChannelInboundHandlerAdapter;
import io.netty.channel.ChannelOption;
import io.netty.channel.EventLoopGroup;
import io.netty.channel.nio.NioEventLoopGroup;
import io.netty.channel.socket.SocketChannel;
import io.netty.channel.socket.nio.NioSocketChannel;
import io.netty.handler.codec.json.JsonObjectDecoder;
import io.netty.handler.codec.string.StringEncoder;
import io.netty.handler.codec.string.StringDecoder;
import io.netty.util.CharsetUtil;
import org.json.JSONArray;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.zip.GZIPOutputStream;
import java.util.logging.Level;
import java.util.logging.Logger;

public class NettyClient extends ChannelInboundHandlerAdapter {
    
    private final String SOAR_SERVER_IP;
    private final int SOAR_SERVER_PORT;
    private static String response;

    public NettyClient(String ip, int port) {
        this.SOAR_SERVER_IP = ip;
        this.SOAR_SERVER_PORT = port;
    }

    public String sendCompressedData(JSONArray newAppListJson) {
        EventLoopGroup group = new NioEventLoopGroup();
        try {
            Bootstrap clientBootstrap = new Bootstrap();
            clientBootstrap.group(group)
                    .channel(NioSocketChannel.class)
                    .option(ChannelOption.SO_KEEPALIVE, true)
                    .handler(new ChannelInitializer<SocketChannel>() {
                        @Override
                        protected void initChannel(SocketChannel ch) {
                            ch.pipeline().addLast(new ClientHandler());
                        }
                    });

            Channel channel = clientBootstrap.connect(SOAR_SERVER_IP, SOAR_SERVER_PORT).sync().channel();
            ChannelHandlerContext ctx = channel.pipeline().firstContext();
            byte[] compressedData = compressData(newAppListJson.toString());

            ByteBuf request = ctx.alloc().buffer();
            request.writeBytes(compressedData);

            ctx.writeAndFlush(request).sync();
            channel.closeFuture().sync();

            return response;
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        } finally {
            group.shutdownGracefully();
        }
    }

   

    private static byte[] compressData(final String str) {
        GZIPOutputStream gzip = null;
        try {
            if (str == null || str.length() == 0) {
                return null;
            }
            ByteArrayOutputStream obj = new ByteArrayOutputStream();
            gzip = new GZIPOutputStream(obj);
            gzip.write(str.getBytes("UTF-8"));
            gzip.flush();
            gzip.close();
            return obj.toByteArray();
        } catch (IOException ex) {
            Logger.getLogger(NettyClient.class.getName()).log(Level.SEVERE, null, ex);
        } finally {
            try {
                if (gzip != null) {
                    gzip.close();
                }
            } catch (IOException ex) {
                Logger.getLogger(NettyClient.class.getName()).log(Level.SEVERE, null, ex);
            }
        }
        return null;
    }

    private static class ClientHandler extends ChannelInboundHandlerAdapter {
        @Override
        public void channelRead(ChannelHandlerContext ctx, Object msg) {
            response = ((ByteBuf) msg).toString(CharsetUtil.UTF_8);
            System.out.println("Client received responsessssss: " + response);
            ctx.channel().flush();
        }

        @Override
        public void exceptionCaught(ChannelHandlerContext ctx, Throwable cause) {
            cause.printStackTrace();
            ctx.close();
        }
    }
}
