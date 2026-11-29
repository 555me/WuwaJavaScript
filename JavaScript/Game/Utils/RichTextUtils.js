"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RichTextUtils = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
LanguageSystem_1 = require("../../Core/Common/LanguageSystem");
Log_1 = require("../../Core/Common/Log");
CommonDefine_1 = require("../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../Core/Utils/StringUtils");
ModelManager_1 = require("../Manager/ModelManager");
class RichTextUtils
{
    static Vih(e)
    {
        var r = {};
        for (RichTextUtils.CBu.lastIndex = 0; null !== (i = RichTextUtils.CBu.exec(e));)
        {
            var t = i[1];
            i = i[2];
            r[t] = i
        }
        return r
    }
    static DaE(e)
    {
        var r;
        e = e.trim();
        if (/^[+-]?\d+(?:[.,]\d+)?$/.test(e)) return e.includes(".") || e.includes(",") ? "O" : (e = e.replace(/^[+-]/, ""); r = Number(e.slice(-1)); e = Number(e.slice(-2)); 1 === r && 11 !== e ? "S" : 2 <= r && r <= 4 && (e < 12 || 14 < e) ? "P" : "T")
    }
    static Initialize()
    {
        UE.UIText.SetTsGameRichTextDelegate((0, puerts_1.toManualReleaseDelegate)(RichTextUtils.hVa))
    }
    static Destroy()
    {
        UE.UIText.SetTsGameRichTextDelegate(void 0), (0, puerts_1.releaseManualReleaseDelegate)(RichTextUtils.hVa)
    }
}(exports.RichTextUtils = RichTextUtils).CBu = /([^\s=]+)=([^=]*?)(?=\s+[^\s=]+=|\s*$)/g;
RichTextUtils.lVa = () => ModelManager_1.ModelManager.PlayerInfoModel?.GetAccountName() ?? "";
RichTextUtils._Va = () =>
{
    var e = ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender();
    return 1 === e ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_He_Text") : 0 === e ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_She_Text") : ""
};
RichTextUtils.uVa = e =>
{
    var r = ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender();
    return 1 === r ? e.Get(0) : 0 === r ? e.Get(1) : ""
};
RichTextUtils.Hih = e =>
{
    e = e.Get(0);
    e = RichTextUtils.Vih(e);
    return Info_1.Info.IsInTouch() ? StringUtils_1.StringUtils.IsBlank(e.Touch) ? "TouchParamError" : e.Touch : Info_1.Info.IsInGamepad() ? StringUtils_1.StringUtils.IsBlank(e.Gamepad) ? "GamepadParamError" : e.Gamepad : StringUtils_1.StringUtils.IsBlank(e.PC) ? "PCParamError" : e.PC
};
RichTextUtils.jih = e =>
{
    if (!e.IsValidIndex(1)) return "ParamError";
    var r = e.Get(0);
    e = e.Get(1);
    t = RichTextUtils.Vih(r);
    if (LanguageSystem_1.LanguageSystem.PackageLanguage.startsWith(CommonDefine_1.RUSSIA_ISO639_1))
    {
        r = RichTextUtils.DaE(e);
        if (!r) return "ParamError";
        switch (r)
        {
            case "S":
                return t.S ?? "ParamError";
            case "P":
                return t.P ?? "ParamError";
            case "T":
                return t.T ?? t.P ?? "ParamError";
            case "O":
                return t.O ?? t.P ?? t.T ?? "ParamError"
        }
    }
    r = Number(e);
    return t.T && 2 < r ? t.T : 1 < r ? t.P : t.S
};
RichTextUtils.CR1 = e =>
{
    e = e.Get(0);
    e = RichTextUtils.Vih(e);
    if ("Global" === e.VarType)
    {
        e = ModelManager_1.ModelManager.WorldModel?.GetWorldStateGeneric(e.Key);
        if (e) return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e)
    }
    return ""
};
RichTextUtils.cVa = {
    PlayerName: RichTextUtils.lVa,
    TA: RichTextUtils._Va,
    SexShowName: RichTextUtils.uVa,
    Ipt: RichTextUtils.Hih,
    Sap: RichTextUtils.jih,
    Var: RichTextUtils.CR1
};
RichTextUtils.hVa = (e, r) =>
{
    var t = RichTextUtils.cVa[e];
    return t ? t(r) : (Log_1.Log.CheckError() && Log_1.Log.Error("TextUtil", 10, "找不到对应的富文本方法", ["RichType", e]), "NoFunc")
};
//# sourceMappingURL=RichTextUtils.js.map
