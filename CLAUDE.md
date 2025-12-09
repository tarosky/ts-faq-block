# Tarosky FAQ Block

これはWordPressプラグインです。

## このプラグインの目的

## コマンド

```bash
# Docker(wp-env) 起動＆停止
npm start
npm stop
# .wp-env.jsonの設定を変更したら反映する
npm run update
# wp-cliを使う
npm run cli plugin list
npm run cli -- post list --s="検索キーワード"
# ブロックのビルド
npm run build
# フォーマット系
npm run lint:js
npm run lint:css
npm run format
```

## ローカル開発

`plugins/mu-plugins/local-config.php` では特定のユーザーとしてアクセスできるようにしています。
`TS_LOGGED_IN_AS` でユーザー名を指定すると、そのユーザーになります。
