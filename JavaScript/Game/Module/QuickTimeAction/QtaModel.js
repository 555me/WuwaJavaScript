"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QtaModel = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
QtaCustomizationContext_1 = require("./Context/QtaCustomizationContext");
QtaLog_1 = require("./QtaLog");
DT_QTA_PATH = "/Game/Aki/Data/QuickTimeAction/DT_Qta.DT_Qta";
UI_EDITOR_PATH = "UIEditor";
UI_RESOURCES_PATH = "UIResources";
class QtaModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.hJ = -1;
        this.ZEl = 0;
        this.jOC = void 0;
        this.tIl = void 0;
        this.$OC = new Map;
        this.WOC = new Map;
        this.KOC = new Map
    }
    OnInit()
    {

        return this.QOC(), !0
    }
    OnLeaveLevel()
    {

        return this.ZEl = 0;
        this.ClearPreloadCache();
        this.tIl?.clear(), !0
    }
    CreateQtaContext(e; s = void 0; i = 0; o = void 0)
    {

        var r = this.GetQtaConfig(e);
        if (r)
        {

            let t = void 0;
            if (0 === r.BaseConfig.QtaType) return (t = new QtaCustomizationContext_1.QtaCustomizationContext).QtaId = e;
            t.Source = i;
            t.HandleId = ++this.ZEl;
            t.ResultCallback = s;
            t.ExtraParams = o;
            t.SetConfig(r), t
        }
    }
    SetCurrentQta(t)
    {

        this.hJ = t.HandleId;
        this.tIl || (this.tIl = new Map);
        this.tIl.set(t.HandleId, t)
    }
    async QOC()
    {

        var t = [];
        if (!this.jOC)
        {

            const e = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadAsync(DT_QTA_PATH, UE.DataTable; t =>
            {

                t ? this.jOC = t : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "Qta初始资源加载失败", ["path", DT_QTA_PATH]);
                e.SetResult(!!t)
            }, 100), t.push(e.Promise)
        }
        for (const s of ["BP_QtaCustomization_LimitedHold_C", "EffectModelPostProcess_C"])
        {

            const i = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync(s, () =>
            {

                i.SetResult(!0)
            }), t.push(i.Promise)
        }
        return await Promise.all(t), !0
    }
    GetQtaConfig(t)
    {

        var e = this.KOC.get(t);
        return e || ((e = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.jOC, t.toString())) ? this.KOC.set(t, e) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "找不到Qta配置", ["QtaId", t]), e)
    }
    GetQtaHandleId()
    {

        return this.hJ
    }
    ClearQtaHandleId(t)
    {

        t = t ?? this.hJ;
        t = this.tIl?.get(t)?.QtaId;
        t && (this.KOC.delete(t); this.WOC.delete(t));
        this.hJ = -1
    }
    GetQtaContext(t)
    {

        return this.tIl?.get(t)
    }
    GetQtaDa(t, e)
    {

        t = this.GetQtaConfig(t);
        t && 0 === t.BaseConfig.QtaType && t.BaseConfig.CustomizationConfig.DaConfig && e.push(t.BaseConfig.CustomizationConfig.DaConfig.ToAssetPathName())
    }
    GetQtaItemName(t)
    {

        var e = this.GetQtaConfig(t);
        if (e && 0 === e.BaseConfig.QtaType)
        {

            e = e.BaseConfig.CustomizationConfig;
            if (1 === e?.ViewType) return 4 < e.ViewName.length ? (QtaLog_1.QtaLog.Info(void 0, "使用配置指定的ui", ["", e.ViewName], ["qtaId", t]), e.ViewName) : "UiItem_CircularLimitedLongPress"
        }
    }
    GetQtaViewName(t)
    {

        t = this.GetQtaConfig(t);
        if (t && 0 === t.BaseConfig.QtaType)
        {

            t = t.BaseConfig.CustomizationConfig;
            if (2 === t?.ViewType) return "CaptureCollectView";
            if (3 === t?.ViewType && 4 < t.ViewName.length) return t.ViewName
        }
    }
    GetQtaUiResource(t; e = !1)
    {

        if (!e) return this.$OC.get(t);
        let s = this.$OC.get(t);
        return s || (s = {}; this.$OC.set(t, s)), s
    }
    GetQtaPromptObj(t)
    {

        return this.WOC.get(t)
    }
    GetQtaPromptResource(t, e; s = !1)
    {

        if (!s) return this.WOC.get(t)?.get(e);
        let i = this.WOC.get(t);
        o = (i || (i = new Map; this.WOC.set(t, i)), i.get(e));
        return o || (o = {}, i.set(e, o));
        o.CueIds = [], o
    }
    LoadQtaResource(t)
    {

        var e;
        return this.WOC.has(t) ? [] : (this.XOC(e = [], t), e)
    }
    XOC(s, i)
    {

        var t;
        o = this.GetQtaConfig(i);
        if (o)
        {

            let e = void 0;
            for (let t = 0; t < o.BaseConfig.InputConfig.Num(); t++)(e = o.BaseConfig.InputConfig.Get(t).Icon.ToAssetPathName()) && "None" !== e && (e.includes(UI_EDITOR_PATH) && (e = e.replace(UI_EDITOR_PATH, UI_RESOURCES_PATH)), s.push(this.YOC(i, e, UE.LGUITexturePackerSpriteData)));
            for (let t = 0; t < o.Prompt.Num(); t++)
            {

                var r = o.Prompt.Get(t);
                if (r?.PromptContent)
                {

                    const n = r.PromptType;
                    var a = this.GetQtaPromptResource(i, n, !0);
                    if (a)
                    {

                        a.Audio = r.PromptContent.Audio.ToAssetPathName();
                        for (let t = 0; t < r.PromptContent.Cue.Num(); t++)
                        {

                            var h = r.PromptContent.Cue.Get(t);
                            0 < h && a.CueIds.push(MathUtils_1.MathUtils.LongToNumber(MathUtils_1.MathUtils.BigIntToLong(h)))
                        }
                    }(e = r.PromptContent.ScreenEffectType1.ToAssetPathName()) && "None" !== e && s.push(this.zOC(i, n, e, UE.EffectScreenPlayData_C)), (e = r.PromptContent.ScreenEffectType2.ToAssetPathName()) && "None" !== e && ResourceSystem_1.ResourceSystem.LoadTypeAsync("EffectModelPostProcess_C", () =>
                    {

                        s.push(this.zOC(i, n, e, UE.EffectModelPostProcess_C))
                    }), (e = r.PromptContent.CameraShake.ToAssetPathName()) && "None" !== e && s.push(this.zOC(i, n, e, UE.Class)), (e = r.PromptContent.GamepadShake.ToAssetPathName()) && "None" !== e && s.push(this.zOC(i, n, e, UE.KuroForceFeedbackEffect))
                }
            }
            0 === o.BaseConfig.QtaType && (t = o.BaseConfig.CustomizationConfig?.DaConfig) && (t = t.ToAssetPathName()) && "None" !== t && s.push(this.YOC(i, t, UE.BP_QtaCustomizationBase_C))
        }
    }
    async YOC(s, i, o)
    {

        const r = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(i, o; t =>
        {

            var e;
            t ? (e = this.GetQtaUiResource(s, !0)) && (o.StaticClass().IsChildOf(UE.LGUITexturePackerSpriteData.StaticClass()) ? e.Icon = t : o.StaticClass().IsChildOf(UE.BP_QtaCustomizationBase_C.StaticClass()) && (e.Da = t)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "Qta资源加载失败", ["qtaId", s], ["path", i]);
            r.SetResult(!!t)
        }, 100), r.Promise
    }
    async zOC(s, i, o, r)
    {

        const a = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(o, r; t =>
        {

            var e;
            t ? ((e = this.GetQtaPromptResource(s, i, !0)) && (r.StaticClass().IsChildOf(UE.EffectScreenPlayData_C.StaticClass()) ? e.ScreenEffect1 = t : r.StaticClass().IsChildOf(UE.EffectModelPostProcess_C.StaticClass()) ? (e.ScreenEffect2 = t; e.ScreenEffect2Path = o) : r.StaticClass().IsChildOf(UE.CameraShakeBase.StaticClass()) ? e.CameraShake = t : r.StaticClass().IsChildOf(UE.KuroForceFeedbackEffect.StaticClass()) && (e.GamepadShake = t)); a.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "Qta资源加载失败", ["qtaId", s], ["path", o]); a.SetResult(!1))
        }, 100), a.Promise
    }
    ClearPreloadCache(t)
    {

        void 0 !== t ? (this.KOC.delete(t); this.$OC.delete(t); this.WOC.delete(t)) : (this.KOC.clear(); this.$OC.clear(); this.WOC.clear())
    }
}
exports.QtaModel = QtaModel;
//# sourceMappingURL=QtaModel.js.map
