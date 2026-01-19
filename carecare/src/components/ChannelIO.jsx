import React, { useEffect } from 'react';

const ChannelIO = () => {
    useEffect(() => {
        if (window.ChannelIO) {
            return;
        }

        var ch = function() {
            ch.c(arguments);
        };
        ch.q = [];
        ch.c = function(args) {
            ch.q.push(args);
        };
        window.ChannelIO = ch;

        const s = document.createElement("script");
        s.type = "text/javascript";
        s.async = true;
        s.src = "https://cdn.channel.io/plugin/ch-plugin-web.js";
        
        s.onload = function () {
            window.ChannelIO('boot', {
                "pluginKey": "c8ea773b-948a-4057-839d-6ca925f6e349" 
            });
        };

        const x = document.getElementsByTagName("script")[0];
        if (x.parentNode) {
            x.parentNode.insertBefore(s, x);
        }

        return () => {
            window.ChannelIO('shutdown');
            if (x.parentNode) {
                x.parentNode.removeChild(s);
            }
            delete window.ChannelIO;
        };
    }, []);

    return null;
};

export default ChannelIO;
