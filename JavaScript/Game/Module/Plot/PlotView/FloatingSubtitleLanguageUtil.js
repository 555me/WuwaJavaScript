"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloatingSubtitleLanguageUtil = void 0;
const UE = require("ue");
LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
FloatingSubtitle2DAll_1 = require("../../../../Core/Define/ConfigQuery/FloatingSubtitle2DAll");
FloatingSubtitleLanguageDiffPreprocessor_1 = require("../../../LevelGamePlay/StaticScene/Preprocessor/FloatingSubtitleLanguageDiffPreprocessor");
SPACE_MARK = "#";
SPACE_GLYPH = "　";
SPACE_SIZE_RATIO = .465;
LAYOUT_BASE_FONT_SIZE = 110;
class FloatingSubtitleLanguageUtil
{
    static GetFontSize(e)
    {
        var t = FloatingSubtitleLanguageUtil.lCM(e);
        return 0 < t ? t : e.Size
    }
    static EnableTextAdaptSize(e)
    {
        e = e?.GetOwner()?.GetComponentByClass(UE.BP_3DTextAdaptSize_C.StaticClass());
        e && (e.Vertical = FloatingSubtitleLanguageDiffPreprocessor_1.FloatingSubtitleLanguageDiffPreprocessor.GetLayoutTag() === FloatingSubtitleLanguageDiffPreprocessor_1.FLOATING_SUBTITLE_VERTICAL_TAG; e.AdaptEnabled = !0)
    }
    static GetLayoutScale(e)
    {
        return 0 < e ? e / LAYOUT_BASE_FONT_SIZE : 1
    }
    static GetSpaceSize(e)
    {
        return 0 < e ? Math.max(1, Math.round(e * SPACE_SIZE_RATIO)) : 0
    }
    static ApplySpaceMark(e)
    {
        e && FloatingSubtitleLanguageUtil.RefreshSpaceMark(e; e.GetText(); FloatingSubtitleLanguageUtil.GetSpaceSize(e.GetSize()))
    }
    static RefreshSpaceMark(e, t, a)
    {
        return !(!e || a <= 0 || FloatingSubtitleLanguageDiffPreprocessor_1.FloatingSubtitleLanguageDiffPreprocessor.GetLayoutTag() !== FloatingSubtitleLanguageDiffPreprocessor_1.FLOATING_SUBTITLE_VERTICAL_TAG || void 0 === (t = FloatingSubtitleLanguageUtil.yEM(t, a)) || (e.SetRichText(!0); e.SetText(t), 0))
    }
    static yEM(r, i)
    {
        if (r && r.includes(SPACE_MARK))
        {
            let e = "";
            t = !1;
            a = !1;
            for (const n of r)
            {
                if ("<" === n) t = !0;
                else if (">" === n) t = !1;
                else if (!t && n === SPACE_MARK)
                {
                    e += `<size=${i}><color=#00000000>${SPACE_GLYPH}</color></size>`;
                    a = !0;
                    continue
                }
                e += n
            }
            return a ? e : void 0
        }
    }
    static GetScaleMap(e)
    {
        var t;
        a = new Map;
        r = FloatingSubtitle2DAll_1.configFloatingSubtitle2DAll.GetConfigList();
        if (r)
            for (const i of r) i.SequenceName === e && (t = FloatingSubtitleLanguageUtil._CM(i), a.set(i.TextKey, 0 < t ? t : 1));
        return a
    }
    static lCM(e)
    {
        switch (LanguageSystem_1.LanguageSystem.PackageLanguageType)
        {
            case 1:
                return e.SizeEn;
            case 2:
                return e.SizeJa;
            case 3:
                return e.SizeKo;
            case 4:
                return e.SizeRu;
            case 5:
                return e.SizeZhHant;
            case 6:
                return e.SizeDe;
            case 7:
                return e.SizeEs;
            case 8:
                return e.SizePt;
            case 9:
                return e.SizeIdn;
            case 10:
                return e.SizeFr;
            case 11:
                return e.SizeVi;
            case 12:
                return e.SizeTh;
            default:
                return 0
        }
    }
    static _CM(e)
    {
        switch (LanguageSystem_1.LanguageSystem.PackageLanguageType)
        {
            case 1:
                return e.ScaleEn;
            case 2:
                return e.ScaleJa;
            case 3:
                return e.ScaleKo;
            case 4:
                return e.ScaleRu;
            case 5:
                return e.ScaleZhHant;
            case 6:
                return e.ScaleDe;
            case 7:
                return e.ScaleEs;
            case 8:
                return e.ScalePt;
            case 9:
                return e.ScaleIdn;
            case 10:
                return e.ScaleFr;
            case 11:
                return e.ScaleVi;
            case 12:
                return e.ScaleTh;
            default:
                return 0
        }
    }
}
exports.FloatingSubtitleLanguageUtil = FloatingSubtitleLanguageUtil;
//# sourceMappingURL=FloatingSubtitleLanguageUtil.js.map
