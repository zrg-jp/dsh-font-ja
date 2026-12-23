# dsh-font-ja

> **アーカイブ（役目を終えました）**
>
> DSH `0.2.1` 系以降は、本体の「設定 → 一般 → フォント」で UI・コードのフォントを指定でき、指定したフォントが本体の既定スタックの前に置かれます。日本語字形にするには、UI フォントへ例えば `Hiragino Sans, Hiragino Kaku Gothic ProN, Yu Gothic` を入力してください。本体の CSS はこのプラグインが上書きする `--dsw-font-family` / `--ds-font-family-code` を `body` 上で再定義するため、DSH `0.2.1` 以降ではこのプラグインの上書きは効かない見込みです（実ブラウザでの確認は未実施）。
>
> このリポジトリは **DSH `0.2.0` 以前向けの履歴保管**であり、今後のメンテナンスや新しい DSH への対応は行いません。DSH `0.2.1` 以降では導入せず、すでに導入している場合は profile の `font-ja` エントリを外してください。

[DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) Web の UI/コードフォントで、
日本語字形（ヒラギノ等）を中国語フォントより優先させるローカル client プラグイン。

## インストール

```sh
# このリポジトリのルートで実行する
ln -s "$(pwd)" ~/.dsh/local-plugins/dsh-font-ja
```

profile（例: `~/.dsh/profiles/web/cordis.patch.yml`）に追記する:

```yaml
- insert:
    - id: font-ja
      name: /Users/<user>/.dsh/local-plugins/dsh-font-ja/lib/index.js
```

client 側は `package.json` の `dsh.client` 宣言（`lib/client.js`、`immediately: true`）で読み込まれる。
反映はページ再読み込みのみ。

## License

MIT
