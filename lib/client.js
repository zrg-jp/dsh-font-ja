window.__ModuleLoader__.load({
	id: "dsh-font-ja",
	factory: (require) => {
		var module = { exports: {} };
		// 既定テーマ（dsh-client-ui-theme）は "PingFang SC" をヒラギノより前に置くため、
		// CJK 統合漢字が簡体字字形で描画される。日本語フォントを先頭に置いた値で
		// 同じ CSS 変数を上書きする。:root:root で詳細度を上げ、style タグの挿入順に依存しない。
		const css = [
			":root:root{",
			"--dsw-font-family:-apple-system,BlinkMacSystemFont,\"Hiragino Sans\",\"Hiragino Kaku Gothic ProN\",\"Yu Gothic UI\",\"Yu Gothic\",Meiryo,\"Noto Sans JP\",\"Segoe UI\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;",
			"--ds-font-family-code:\"SF Mono\",\"JetBrains Mono\",\"Fira Code\",Consolas,\"Liberation Mono\",Menlo,Courier,\"Hiragino Sans\",\"Hiragino Kaku Gothic ProN\",\"Yu Gothic\",Meiryo,monospace;",
			"}"
		].join("");
		const tagId = "dsh-font-ja/override.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-font-ja";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		module.exports.name = "dsh-font-ja";
		module.exports.apply = function apply() {};
		return module.exports;
	}
});
