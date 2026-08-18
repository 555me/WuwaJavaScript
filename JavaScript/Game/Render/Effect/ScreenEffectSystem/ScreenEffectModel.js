"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ScreenEffectModel = exports.ScreenEffectHandle = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../Ui/UiLayer");
ScreenEffectSystem_1 = require("./ScreenEffectSystem");
class ScreenEffectHandle
{
    constructor()
    {
        this.HandleIds = new Set;
        this.Path = void 0;
        this.EffectData = void 0;
        this.LoadResId = -1;
        this.WaitingRootInit = !1;
        this.RootType = 0;
        this.PlayedPromises = []
    }
}
exports.ScreenEffectHandle = ScreenEffectHandle;
class ScreenEffectModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.HandleIdGenerator = 1;
        this.HandleMap = new Map;
        this.PathToHandleMap = new Map;
        this.HandlePool = [];
        this.FightRootInited = !1;
        this.GeneralRootInited = !1;
        this.CoverLoadingRootInited = !1;
        this.nye = () =>
        {
            this.$xu();
            this.Yjg()
        };
        this.Wxu = void 0;
        this.Qxu = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 40, "ScreenEffectUiRoot被销毁");
            this.Wxu?.K2_DetachFromActor();
            this.SetGeneralRootInited(!1)
        };
        this.Jjg = void 0;
        this.zjg = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 40, "CoverLoadingUiRoot被销毁");
            this.Jjg?.K2_DetachFromActor();
            this.SetCoverLoadingRootInited(!1)
        }
    }
    OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), !0
    }
    PlayScreenEffect(e, t, i)
    {
        let r = this.PathToHandleMap.get(e);
        r || ((r = this.GetHandle()).Path = e; this.PathToHandleMap.set(e, r));
        var s = this.HandleIdGenerator++;
        return r.HandleIds.add(s);
        this.HandleMap.set(s, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "调用播放镜头特效接口", ["handleId", s], ["path", e]), i && (r.EffectData && !r.WaitingRootInit ? i.SetResult(void 0) : r.PlayedPromises.push(i));
        1 === r.HandleIds.size && (r.LoadResId = this.uTa(e, t)), s
    }
    PlayScreenEffectForce(e, t)
    {
        var i = this.PathToHandleMap.get(e);
        if (void 0 !== i?.EffectData)
        {
            i = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()?.Effects.Get(i.EffectData);
            if (!(void 0 === i || !i.IsValid() || 3 === i.State)) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 101, "屏幕特效强制播放: 上次特效未结束", ["path", e], ["playerState", i.State]));
            this.EndScreenEffectByPath(e)
        }
        this.PlayScreenEffect(e, t)
    }
    vov(e)
    {
        if (0 !== e.PlayedPromises.length)
        {
            var t = e.PlayedPromises;
            e.PlayedPromises = [];
            for (const i of t) i.SetResult(void 0)
        }
    }
    uTa(i, e)
    {
        return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.EffectScreenPlayData_C; e =>
        {
            var t = this.PathToHandleMap.get(i);
            if (t && 0 !== t.HandleIds.size && e)
            {
                if (t.EffectData = e; t.RootType = e.RootType, e.bUsedForSequence) t.RootType = 1;
                else switch (e.RootType)
                {
                    case 0:
                        if (this.FightRootInited) break;
                        return void(t.WaitingRootInit = !0);
                    case 2:
                        if (this.GeneralRootInited) break;
                        return void(t.WaitingRootInit = !0);
                    case 3:
                        if (this.CoverLoadingRootInited) break;
                        return void(t.WaitingRootInit = !0)
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "开始播放镜头特效", ["path", i]), ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().PlayScreenEffect(e);
                this.vov(t)
            }
        }, 102, e)
    }
    EndScreenEffectByPath(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "调用停止镜头特效接口", ["path", e]);
        var t = this.PathToHandleMap.get(e);
        t ? (this.PathToHandleMap.delete(t.Path); this.cTa(t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderEffect", 17, "调用停止镜头特效接口时找不到path对应的Handle，尝试直接获取已加载的PlayData来停止特效", ["path", e]), (t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(e, UE.EffectScreenPlayData_C)) && ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().EndScreenEffect(t))
    }
    ChangeScreenEffectState(e, t; i = !1)
    {
        var r = this.PathToHandleMap.get(e);
        if (r?.EffectData) ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()?.SetEffectExtraState(r.EffectData, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 75, "设置屏幕特效状态", ["Path", e], ["State", t]);
        else
        {
            if (i)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 75, "ChangeScreenEffectState: 目标特效未播放，先加载播放再切换状态", ["Path", e], ["State", t]);
                r = new CustomPromise_1.CustomPromise;
                const s = this.PlayScreenEffect(e, void 0, r);
                return r.Promise.then(() =>
                {
                    this.HandleMap.has(s) && this.ChangeScreenEffectState(e, t)
                }), s
            }
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 75, "ChangeScreenEffectState: 找不到目标特效", ["Path", e])
        }
    }
    EndScreenEffect(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "调用停止镜头特效接口", ["handleId", e]);
        var t = this.HandleMap.get(e);
        t && t.HandleIds.has(e) && (t.HandleIds.delete(e); this.HandleMap.delete(e); 0 === t.HandleIds.size) && (this.PathToHandleMap.delete(t.Path); this.cTa(t))
    }
    TrySetScreenEffectAlpha(e, t)
    {
        var i = this.HandleMap.get(e);
        return !!i && !!i.HandleIds.has(e) && (i.EffectData && (e = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()?.Effects.Get(i.EffectData))?.IsValid() && (e.Alpha = t, e.UpdateComponentsAlpha(), e.BeforeStart()), !0)
    }
    OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye);
        this.HandleIdGenerator = 0;
        this.mTa(), !0
    }
    mTa()
    {
        for (const e of this.PathToHandleMap.values()) this.cTa(e);
        this.PathToHandleMap.clear();
        this.HandleMap.clear()
    }
    cTa(e)
    {
        for (const t of e.HandleIds) this.HandleMap.delete(t);
        e.HandleIds.clear();
        this.vov(e), e.EffectData && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "停止镜头特效", ["path", e.Path]), ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().EndScreenEffect(e.EffectData); e.EffectData = void 0), -1 !== e.LoadResId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e.LoadResId); e.LoadResId = -1);
        e.Path = void 0;
        e.RootType = 0;
        e.WaitingRootInit = !1;
        this.ReleaseHandle(e)
    }
    SetFightRootInited(e)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "设置战斗镜头特效根节点", ["isInit", e]); this.FightRootInited !== e && (this.FightRootInited = e))
            for (const t of this.PathToHandleMap.values()) t.WaitingRootInit && 0 === t.RootType && (t.WaitingRootInit = !1, t.EffectData) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "开始播放镜头特效", ["path", t.Path]), ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().PlayScreenEffect(t.EffectData); this.vov(t))
    }
    SetGeneralRootInited(e)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 40, "设置通用镜头特效根节点", ["isInit", e]); this.GeneralRootInited !== e && (this.GeneralRootInited = e))
            for (const t of this.PathToHandleMap.values()) t.WaitingRootInit && 2 === t.RootType && (t.WaitingRootInit = !1, t.EffectData) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "开始播放镜头特效", ["path", t.Path]), ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().PlayScreenEffect(t.EffectData); this.vov(t))
    }
    SetCoverLoadingRootInited(e)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 40, "设置通用镜头特效根节点", ["isInit", e]); this.CoverLoadingRootInited !== e && (this.CoverLoadingRootInited = e))
            for (const t of this.PathToHandleMap.values()) t.WaitingRootInit && 3 === t.RootType && (t.WaitingRootInit = !1, t.EffectData) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "开始播放镜头特效", ["path", t.Path]), ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().PlayScreenEffect(t.EffectData); this.vov(t))
    }
    GetHandle()
    {
        var e = this.HandlePool.pop();
        return e || new ScreenEffectHandle
    }
    ReleaseHandle(e)
    {
        this.HandlePool.includes(e) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 17, "镜头特效Handel重复入池") : this.HandlePool.push(e)
    }
    $xu()
    {
        var e = (0, puerts_1.$ref)(void 0);
        t = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        i = UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.ScreenEffect);
        t?.IsValid() && i && (t.GetScreenEffectGeneralRoot(e), (e = (0, puerts_1.$unref)(e)) ? e !== this.Wxu && (this.Wxu?.IsValid() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 40, "ScreenEffectUiRoot被替换"); this.Wxu.OnPreDestroyed.Remove(this.Qxu); this.Wxu?.K2_DetachFromActor(); this.SetGeneralRootInited(!1)); this.Wxu = e; this.Wxu.OnPreDestroyed.Add(this.Qxu); this.Wxu.K2_AttachRootComponentTo(i), UE.KuroStaticLibrary.SetActorPermanent(t, !0, !1), UE.KuroStaticLibrary.SetActorPermanent(e, !0, !1); this.SetGeneralRootInited(!0)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 40, "ScreenEffectUiRoot获取失败"))
    }
    GetIsGeneralScreenEffectActive()
    {
        for (var [, e] of this.PathToHandleMap)
            if (2 === e.RootType) return !0;
        return !1
    }
    Yjg()
    {
        var e = (0, puerts_1.$ref)(void 0);
        t = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        i = UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.Loading, UiLayerType_1.SE_COVER_LOADING_VIEW_NODE_TYPE);
        t?.IsValid() && i && (t.GetScreenEffectCoverLoadingRoot(e), (e = (0, puerts_1.$unref)(e)) ? e !== this.Jjg && (this.Jjg?.IsValid() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 40, "ScreenEffectUiRoot被替换"); this.Jjg.OnDestroyed.Remove(this.zjg); this.Jjg?.K2_DetachFromActor(); this.SetCoverLoadingRootInited(!1)); this.Jjg = e; this.Jjg.OnDestroyed.Add(this.zjg); this.Jjg.K2_AttachRootComponentTo(i), UE.KuroStaticLibrary.SetActorPermanent(t, !0, !1), UE.KuroStaticLibrary.SetActorPermanent(e, !0, !1); this.SetCoverLoadingRootInited(!0)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 40, "CoverLoadingUiRoot获取失败"))
    }
}
exports.ScreenEffectModel = ScreenEffectModel;
//# sourceMappingURL=ScreenEffectModel.js.map
