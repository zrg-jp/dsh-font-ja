# dsh-font-ja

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
