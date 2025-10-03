FROM httpd:2.4

# Enable required modules
RUN sed -i '/#LoadModule proxy_module/s/^#//' /usr/local/apache2/conf/httpd.conf
RUN sed -i '/#LoadModule proxy_http_module/s/^#//' /usr/local/apache2/conf/httpd.conf
RUN sed -i '/#LoadModule rewrite_module/s/^#//' /usr/local/apache2/conf/httpd.conf

# Copy custom config
COPY ./my_react.conf /usr/local/apache2/conf/extra/my_react.conf
RUN echo "Include conf/extra/my_react.conf" >> /usr/local/apache2/conf/httpd.conf
