"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiTextTranslationUtils = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../Common/Log"),
    MultiTextLang_1 = require("../Define/ConfigQuery/MultiTextLang"),
    PrefabRichTextDataById_1 = require("../Define/ConfigQuery/PrefabRichTextDataById"),
    PrefabTextItemByItemId_1 = require("../Define/ConfigQuery/PrefabTextItemByItemId"),
    Macro_1 = require("../Preprocessor/Macro");
class UiTextTranslationUtils {
    static Kz(e) {
        1 === e.overflowType && (e.bBestFit = e.verticalOverflowBestFitSwitch)
    }
    static Xlc(e, t) {
        e = PrefabRichTextDataById_1.configPrefabRichTextDataById.GetConfig(e);
        e && (e.IsIncludeGameText ? (t.SetGameRichText(!0), t.SetRichText(!0)) : e.IsIncludeRichText && t.SetRichText(!0))
    }
    static Initialize() {
        UE.UIText.SetTextTranslateDelegate((0, puerts_1.toManualReleaseDelegate)(UiTextTranslationUtils.TranslateText)), UE.UIText.SetLocalTextNewDelegate((0, puerts_1.toManualReleaseDelegate)(UiTextTranslationUtils.Ylc))
    }
    static Destroy() {
        UE.UIText.SetTextTranslateDelegate(void 0), UE.UIText.SetLocalTextDelegate(void 0), UE.UIText.SetLocalTextNewDelegate(void 0), (0, puerts_1.releaseManualReleaseDelegate)(UiTextTranslationUtils.TranslateText), (0, puerts_1.releaseManualReleaseDelegate)(UiTextTranslationUtils.Ylc)
    }
}
exports.UiTextTranslationUtils = UiTextTranslationUtils, (_a = UiTextTranslationUtils).AkiFontData = void 0, UiTextTranslationUtils.TranslateText = t => {
    if (t.TranslateId) {
        let e = void 0;
        (e = 0 !== t.TranslateId ? PrefabTextItemByItemId_1.configPrefabTextItemByItemId.GetConfig(BigInt(t.TranslateId)) : e) && (UiTextTranslationUtils.Kz(t), t.ShowTextNew(e.Text))
    } else t.text = ""
}, UiTextTranslationUtils.TextShowTranslateId = !1, UiTextTranslationUtils.Ylc = (e, t, i) => {
    if (_a.TextShowTranslateId) return t.TranslateId.toString();
    _a.Xlc(e, t);
    let a = void 0;
    return a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e), i ? (void 0 === a && (a = t.GetText(), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("TextLanguageSearch", 10, "[GetLocalTextNew]预制体固定文本多语言切换失败，该文本控件Id还没有收集到，将显示预制体上的文本", ["控件Id", t.TranslateId], ["控件自身文本", a]), a !== t.GetText() && UiTextTranslationUtils.Kz(t)) : void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("TextLanguageSearch", 10, "[GetLocalTextNew]格式化字符串传入的表名与文本id无效", ["文本id", e]), a
}, UiTextTranslationUtils.GmReplaceText = e => {
    _a.AkiFontData && e.SetFont(_a.AkiFontData)
};
//# sourceMappingURL=UiTextTranslationUtils.js.map