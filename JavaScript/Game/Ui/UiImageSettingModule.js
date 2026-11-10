"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiImageSettingModule = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../Core/Common/CustomPromise");
Log_1 = require("../../Core/Common/Log");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
GlobalData_1 = require("../GlobalData");
ConfigManager_1 = require("../Manager/ConfigManager");
UiConfig_1 = require("./Define/UiConfig");
UiResourceLoadModule_1 = require("./UiResourceLoadModule");
class PendingUiTransitionLoad
{
    constructor()
    {
        this.ResourceId = ResourceSystem_1.ResourceSystem.InvalidId;
        this.StateKeys = [];
        this.MaxStateKey = 0;
        this.Cancelled = !1;
        this.Completion = new CustomPromise_1.CustomPromise
    }
}
class UiImageSettingModule extends UiResourceLoadModule_1.UiResourceLoadModule
{
    constructor()
    {
        super(...arguments);
        this.LTM = new Map;
        this.PTM = 9;
        this.bTM = 5
    }
    SetSpriteByPathSync(t, i, n, s; e = void 0; o = "js_undefined")
    {
        if (GlobalData_1.GlobalData.World && (i && i.IsValid()))
            if (UiConfig_1.UiConfig.TryGetViewInfo(s)?.LoadAsync) Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "该界面不允许同步加载,Sprite改为异步加载", ["ViewName", s]);
        this.SetSpriteByPathAsync(t, i, n, e, o);
        else
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiImageSetting", 10, "同步设置Sprite接口", ["ViewName", s]);
            let e = this.Qym(t);
            (e = e || ResourceSystem_1.ResourceSystem.Load(t, UE.LGUISpriteData_BaseObject, o)) && e.IsValid() ? i.SetSprite(e, n) : Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "设置Sprite失败，图片加载失败", ["图片路径", t])
        }
    }
    Kym(e, t, i, n; s = void 0)
    {
        t.IsValid() && (e && e.IsValid() ? (t.SetSprite(e, i), s?.(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "设置Sprite失败，图片加载失败", ["图片路径", n]), s?.(!1)))
    }
    SetSpriteByPathAsync(e, i, n; s = void 0; t = "js_undefined")
    {
        var o;
        GlobalData_1.GlobalData.World && i && i.IsValid() && (this.CancelResource(i), (o = this.Qym(e)) ? this.Kym(o, i, n, e, s) : (o = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LGUISpriteData_BaseObject, (e, t) =>
        {
            this.DeleteResourceHandle(i);
            this.Kym(e, i, n, t, s)
        }, 102, t); this.SetResourceId(i, o)))
    }
    async SetSpriteAsync(e, i, n; t = "js_undefined")
    {
        if (GlobalData_1.GlobalData.World && i && i.IsValid())
        {
            this.CancelResource(i);
            var s = this.Qym(e);
            if (s) this.Kym(s, i, n, e);
            else
            {
                const o = new CustomPromise_1.CustomPromise;
                s = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LGUISpriteData_BaseObject, (e, t) =>
                {
                    o.SetResult();
                    this.DeleteResourceHandle(i);
                    this.Kym(e, i, n, t)
                }, 102, t);
                this.SetResourceId(i, s), await o.Promise
            }
        }
    }
    Xym(e, t; i = 5)
    {
        t.IsValid() && (5 === i ? t.SetAllTransitionSprite(e) : t.SetStateSprite(i, e))
    }
    async SetSpriteTransitionByPath(e, t; i = 5; n = "js_undefined")
    {
        var s, o;
        GlobalData_1.GlobalData.World && t && t.IsValid() && (s = [i], (o = this.Qym(e)) ? (this.DTM(t, s; this.bTM); this.Xym(o, t, i)) : (o = await this.ATM(t, e, UE.LGUISpriteData_BaseObject, s; this.bTM, n)) && this.Xym(o, t, i))
    }
    Yym(e, t; i = 9)
    {
        t.IsValid() && (9 === i ? t.SetAllStateSprite(e) : t.SetStateSprite(i, e))
    }
    async SetExtendToggleSpriteTransitionByPath(e, t, i; n = "js_undefined")
    {
        if (GlobalData_1.GlobalData.World && t && t.IsValid())
        {
            var i = i ?? [9];
            s = this.UTM(i);
            o = this.Qym(e);
            if (o)
            {
                this.DTM(t, s; this.PTM);
                for (const r of i) this.Yym(o, t, r)
            }
            else
            {
                var a = await this.ATM(t, e, UE.LGUISpriteData_BaseObject, s; this.PTM, n);
                if (a && t.IsValid())
                    for (const _ of i) this.Yym(a, t, _)
            }
        }
    }
    SetItemQualityIconSync(e, t, i; n = "BackgroundSprite"; s = void 0; o = "js_undefined")
    {
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
        this.SetQualityIconByIdSync(e, t.QualityId, i, n, s, o)
    }
    SetItemQualityIconAsync(e, t; i = "BackgroundSprite"; n = void 0; s = "js_undefined")
    {
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
        this.SetQualityIconByIdAsync(e, t.QualityId, i, n, s)
    }
    lCr(e, t, i)
    {
        var t = ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityById(t);
        e = e.ComponentTags;
        return 0 === e.Num() ? t[i] : (i = e.Get(0).toString(), "string" != typeof t[e = ConfigManager_1.ConfigManager.ComponentConfig.GetQualityConfigParam(i)] ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "配置的表格字段查询到的资源路径不是字符串类型", ["配置的表格字段", i]), "") : t[e])
    }
    SetQualityIconByIdSync(e, t, i; n = "BackgroundSprite"; s = void 0; o = "js_undefined")
    {
        t = this.lCr(e, t, n);
        this.SetSpriteByPathSync(t, e, !1, i, s, o)
    }
    SetQualityIconByIdAsync(e, t; i = "BackgroundSprite"; n = void 0; s = "js_undefined")
    {
        t = this.lCr(e, t, i);
        this.SetSpriteByPathAsync(t, e, !1, n, s)
    }
    SetTextureByPathSync(e, t, i; n = void 0; s = "js_undefined")
    {
        GlobalData_1.GlobalData.World && t && t.IsValid() && (UiConfig_1.UiConfig.TryGetViewInfo(i)?.LoadAsync ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "该界面不允许同步加载,Texture改为异步加载", ["ViewName", i]); this.SetTextureByPathAsync(e, t, n, s)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiImageSetting", 10, "同步设置Texture接口", ["ViewName", i]); n = ResourceSystem_1.ResourceSystem.Load(e, UE.Texture, s); t.SetTexture(n)))
    }
    SetTextureByPathAsync(e, i; n = void 0; t = "js_undefined")
    {
        GlobalData_1.GlobalData.World && i && i.IsValid() && (this.CancelResource(i); e = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Texture, (e, t) =>
        {
            this.DeleteResourceHandle(i), i.IsValid() && (e && e.IsValid() ? (i.SetTexture(e), n?.(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "设置Texture失败，图片加载失败", ["图片路径", t]), n?.(!1)))
        }, 102, t); this.SetResourceId(i, e))
    }
    async SetTextureAsync(e, i; t = "js_undefined")
    {
        if (GlobalData_1.GlobalData.World && i && i.IsValid())
        {
            this.CancelResource(i);
            const n = new CustomPromise_1.CustomPromise;
            e = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Texture, (e, t) =>
            {
                n.SetResult();
                this.DeleteResourceHandle(i), i.IsValid() && (e && e.IsValid() ? i.SetTexture(e) : Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "设置Texture失败，图片加载失败", ["图片路径", t]))
            }, 102, t);
            this.SetResourceId(i, e), await n.Promise
        }
    }
    async SetTextureTransitionByPath(e, t; i = 5; n = "js_undefined")
    {
        GlobalData_1.GlobalData.World && t && t.IsValid() && (e = await this.ATM(t, e, UE.Texture, [i]; this.bTM, n)) && t.IsValid() && (5 === i ? t.SetAllStateTexture(e) : t.SetStateTexture(i, e))
    }
    async SetExtendToggleTextureTransitionByPath(e, t; i = 9; n = "js_undefined")
    {
        GlobalData_1.GlobalData.World && t && t.IsValid() && (e = await this.ATM(t, e, UE.Texture, [i]; this.PTM, n)) && t.IsValid() && (9 === i ? t.SetAllTransitionStateTexture(e) : t.SetTargetStateTexture(i, e))
    }
    async SetExtendToggleTextureTransitionGroupByPath(e, t, i; n = "js_undefined")
    {
        if (GlobalData_1.GlobalData.World && t && t.IsValid())
        {
            var s = await this.ATM(t, e, UE.Texture; this.UTM(i); this.PTM, n);
            if (s && t.IsValid())
            {
                let e = !1;
                for (const o of i)
                    if (9 === o)
                    {
                        e = !0;
                        break
                    } if (e) t.SetAllTransitionStateTexture(s);
                else
                    for (const a of i) t.SetTargetStateTexture(a, s)
            }
        }
    }
    async ATM(t, e, i, n, s; o = "js_undefined")
    {
        this.DTM(t, n, s);
        const a = new PendingUiTransitionLoad;
        return a.StateKeys = n;
        a.MaxStateKey = s;
        this.BTM(t, a);
        a.ResourceId = ResourceSystem_1.ResourceSystem.LoadAsync(e, i; e =>
        {
            this.xTM(t, a), a.Cancelled ? a.Completion.SetResult(void 0) : a.Completion.SetResult(e)
        }, 102, o), a.Completion.Promise
    }
    UTM(t)
    {
        var i = new Array(t.length);
        for (let e = 0; e < t.length; e++) i[e] = t[e];
        return i
    }
    kTM(e, t, i, n)
    {
        for (const s of e)
        {
            if (s === t) return !0;
            for (const o of i)
                if (o === n || s === o) return !0
        }
        for (const a of i)
            if (a === n) return !0;
        return !1
    }
    DTM(e, t, i)
    {
        var n = this.LTM.get(e);
        if (n)
        {
            for (let e = n.length - 1; 0 <= e; e--)
            {
                var s = n[e];
                this.kTM(s.StateKeys, s.MaxStateKey, t, i) && (this.GTM(s), n.splice(e, 1))
            }
            0 === n.length && this.LTM.delete(e)
        }
    }
    BTM(e, t)
    {
        let i = this.LTM.get(e);
        i || (i = []; this.LTM.set(e, i)), i.push(t)
    }
    xTM(e, t)
    {
        var i = this.LTM.get(e);
        i && (0 <= (t = i.indexOf(t)) && i.splice(t, 1); 0 === i.length) && this.LTM.delete(e)
    }
    GTM(e)
    {
        e.Cancelled = !0, e.ResourceId !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e.ResourceId), e.Completion.SetResult(void 0)
    }
    async SetTextureCustomMaterialAsync(e, t; i = "js_undefined")
    {
        if (GlobalData_1.GlobalData.World && t && t.IsValid())
        {
            this.CancelResource(t);
            const n = new CustomPromise_1.CustomPromise;
            e = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInterface; e =>
            {
                n.SetResult();
                this.DeleteResourceHandle(t), t.IsValid() && e && e.IsValid() && t.SetCustomUIMaterial(e)
            }, 100, i);
            this.SetResourceId(t, e), await n.Promise
        }
    }
    _Cr(e, t)
    {
        var i;
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
        e = e.ComponentTags;
        return 0 === e.Num() ? t.Icon : (e = e.Get(0).toString(), "string" != typeof t[i = ConfigManager_1.ConfigManager.ComponentConfig.GetItemConfigParam(e)] ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "配置的表格字段查询到的资源路径不是字符串类型", ["配置的表格字段", e]), "") : t[i])
    }
    SetItemIconSync(e, t, i; n = void 0; s = "js_undefined")
    {
        t = this._Cr(e, t);
        this.SetTextureByPathSync(t, e, i, n, s)
    }
    SetItemIconAsync(e, t; i = void 0; n = "js_undefined")
    {
        t = this._Cr(e, t);
        this.SetTextureByPathAsync(t, e, i, n)
    }
    async SetItemIconTextureAsync(e, t; i = "js_undefined")
    {
        t = this._Cr(e, t);
        await this.SetTextureAsync(t, e, i)
    }
    uCr(e, t, i)
    {
        var t = t.ComponentTags;
        return 0 === t.Num() ? e : (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i); i = t.Get(0).toString(), "string" != typeof e[t = ConfigManager_1.ConfigManager.ComponentConfig.GetRoleConfigParam(i)] ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "配置的表格字段查询到的资源路径不是字符串类型", ["配置的表格字段", i]), "") : e[t])
    }
    SetRoleIconSync(e, t, i, n, s; o = "js_undefined")
    {
        e = this.uCr(e, t, i);
        this.SetTextureByPathSync(e, t, n, s, o)
    }
    vbl(e, t, i)
    {
        var t = t.ComponentTags;
        return 0 === t.Num() || void 0 === (i = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i)) ? e : (e = t.Get(0).toString(), "string" != typeof i[t = ConfigManager_1.ConfigManager.ComponentConfig.GetRoleSkinConfigParam(e)] ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "配置的表格字段查询到的资源路径不是字符串类型", ["配置的表格字段", e]), "") : i[t])
    }
    SetRoleSkinIconAsync(e, t, i, n; s = "js_undefined")
    {
        e = this.vbl(e, t, i);
        this.SetTextureByPathAsync(e, t, n, s)
    }
    SetRoleSkinIconSync(e, t, i, n, s; o = "js_undefined")
    {
        e = this.vbl(e, t, i);
        this.SetTextureByPathSync(e, t, n, s, o)
    }
    SetRoleIconAsync(e, t, i, n; s = "js_undefined")
    {
        e = this.uCr(e, t, i);
        this.SetTextureByPathAsync(e, t, n, s)
    }
    cCr(e, t, i)
    {
        var t = t.ComponentTags;
        return 0 === t.Num() ? e : (e = ConfigManager_1.ConfigManager.ElementInfoConfig.GetElementInfo(i); i = t.Get(0).toString(), "string" != typeof e[t = ConfigManager_1.ConfigManager.ComponentConfig.GetElementConfigParam(i)] ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "配置的表格字段查询到的资源路径不是字符串类型", ["配置的表格字段", i]), "") : e[t])
    }
    SetElementIconSync(e, t, i, n; s = "js_undefined")
    {
        e = this.cCr(e, t, i);
        this.SetTextureByPathSync(e, t, n, void 0, s)
    }
    SetElementIcon(e, t, i; n = "js_undefined")
    {
        e = this.cCr(e, t, i);
        this.SetTextureByPathAsync(e, t, void 0, n)
    }
    mCr(e, t, i)
    {
        var n;
        t = t.ComponentTags;
        return 0 !== t.Num() && i ? (i = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(i); t = t.Get(0).toString(), "string" != typeof i[n = ConfigManager_1.ConfigManager.ComponentConfig.GetMonsterConfigParam(t)] ? (Log_1.Log.CheckError() && Log_1.Log.Error("LguiUtil", 10, "配置的表格字段查询到的资源路径不是字符串类型", ["配置的表格字段", t]), "") : i[n]) : e
    }
    SetMonsterIconSync(e, t, i, n; s = "js_undefined")
    {
        e = this.mCr(e, t, i);
        this.SetTextureByPathSync(e, t, n, void 0, s)
    }
    SetMonsterIconAsync(e, t, i; n = "js_undefined")
    {
        e = this.mCr(e, t, i);
        this.SetTextureByPathAsync(e, t, void 0, n)
    }
    dCr(e, t, i)
    {
        var n;
        t = t.ComponentTags;
        return 0 !== t.Num() && i ? (i = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(i); t = t.Get(0).toString(), "string" != typeof i[n = ConfigManager_1.ConfigManager.ComponentConfig.GetDungeonEntranceConfigParam(t)] ? (Log_1.Log.CheckError() && Log_1.Log.Error("LguiUtil", 10, "配置的表格字段查询到的资源路径不是字符串类型", ["配置的表格字段", t]), "") : i[n]) : e
    }
    SetDungeonEntranceIconSync(e, t, i, n; s = "js_undefined")
    {
        e = this.dCr(e, t, i);
        this.SetTextureByPathSync(e, t, n, void 0, s)
    }
    SetDungeonEntranceIconAsync(e, t, i; n = "js_undefined")
    {
        e = this.dCr(e, t, i);
        this.SetTextureByPathAsync(e, t, void 0, n)
    }
    SetNiagaraTextureAsync(e, i, n, s, o; t = "js_undefined")
    {
        GlobalData_1.GlobalData.World && i && i.IsValid() && (this.CancelResource(i); e = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Texture, (e, t) =>
        {
            this.DeleteResourceHandle(i), i.IsValid() && (e && e.IsValid() ? (i.SetNiagaraEmitterCustomTexture(n, s, e), o?.(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "设置Texture失败，图片加载失败", ["图片路径", t]), o?.(!1)))
        }, 102, t); this.SetResourceId(i, e))
    }
    SetNiagaraTextureSync(e, t, i, n, s; o = void 0; a = "js_undefined")
    {
        GlobalData_1.GlobalData.World && t && t.IsValid() && (UiConfig_1.UiConfig.TryGetViewInfo(s)?.LoadAsync ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 10, "该界面不允许同步加载,Texture改为异步加载", ["ViewName", s]); this.SetNiagaraTextureAsync(e, t, i, n, o, a)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiImageSetting", 10, "同步设置Texture接口", ["ViewName", s]); o = ResourceSystem_1.ResourceSystem.Load(e, UE.Texture, a); t.SetNiagaraEmitterCustomTexture(i, n, o)))
    }
    Qym(e)
    {
        return UE.LGUIManagerActor.GetDynamicSpriteAtlasMgr(GlobalData_1.GlobalData.World)?.GetSpriteData(e)
    }
    Clear()
    {
        for (const e of this.LTM.values())
            for (const t of e) this.GTM(t);
        this.LTM.clear(), super.Clear()
    }
}
exports.UiImageSettingModule = UiImageSettingModule;
//# sourceMappingURL=UiImageSettingModule.js.map
