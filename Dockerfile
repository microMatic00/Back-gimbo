FROM alpine:3.18

ARG PB_VERSION=v0.22.5

RUN apk add --no-cache ca-certificates curl unzip

# crear usuario no-root
RUN addgroup -S pocketbase && adduser -S -G pocketbase pocketbase

# descargar y extraer el binario de PocketBase (ajusta PB_VERSION si quieres otra)
RUN curl -L -o /pocketbase.zip "https://github.com/pocketbase/pocketbase/releases/download/${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip" \
    && unzip /pocketbase.zip -d /usr/local/bin \
    && rm /pocketbase.zip \
    && chmod +x /usr/local/bin/pocketbase

# directorio de datos (en plan gratuito de Render será efímero)
RUN mkdir -p /data && chown pocketbase:pocketbase /data
WORKDIR /data
VOLUME ["/data"]

EXPOSE 8080

USER pocketbase
CMD ["sh", "-c", "/usr/local/bin/pocketbase serve --http 0.0.0.0:${PORT:-8080} --dir /data"]
