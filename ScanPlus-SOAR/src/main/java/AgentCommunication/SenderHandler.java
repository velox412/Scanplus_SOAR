package AgentCommunication;

import io.netty.channel.ChannelHandlerContext;
import io.netty.channel.ChannelInboundHandlerAdapter;


public class SenderHandler extends ChannelInboundHandlerAdapter {

    public void channelActive(ChannelHandlerContext ctx) {
//                 ctx.writeAndFlush("client Connected");
        System.out.println("Client Connected");
    }

    @Override
    public void channelRead(ChannelHandlerContext ctx, Object msg) throws Exception {
//                   System.out.println("Respose for agent " + msg);
    }

    public void exceptionCaught(ChannelHandlerContext ctx, Throwable cause) {
        System.out.println("Connection close from Reciver");
        ctx.close();
    }

}
