"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoController = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
WuWaGoLevelCsvByKey_1 = require("../../../../Core/Define/ConfigQuery/WuWaGoLevelCsvByKey");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
GenericPromptDefine_1 = require("../../GenericPrompt/GenericPromptDefine");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
WuWaGoGlobal_1 = require("../WuWaGoGlobal");
WuWaGoTimeStop_1 = require("../WuWaGoTimeStop");
WuWaGoNormalGameMode_1 = require("./GameMode/WuWaGoNormalGameMode");
class WuWaGoController extends ControllerBase_1.ControllerBase
{
    static Init()
    {
        var o = super.Init();
        return WuWaGoController.sCe(), WuWaGoController.OnRegisterNetEvent(), o
    }
    static Clear()
    {
        return WuWaGoController.aCe(), WuWaGoController.OnUnRegisterNetEvent(), super.Clear()
    }
    static async StartGameplay(o, e)
    {
        var r, a, t;
        return await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(24, 3), !(!(await WuWaGoGlobal_1.WuWaGoGlobal.LoadSettingData())?.IsValid() || ((r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o)) ? (t = WuWaGoController.tLC(r)) ? (r = WuWaGoController.On0(r)) ? (a = ModelManager_1.ModelManager.WuWaGoModel).InitGameData(t, r) ? ((t = a.GameData).OriginPosEntityId = o, WuWaGoController.Wvv(o); WuWaGoController.jn0 = WuWaGoController.$n0(t.PlayMode), WuWaGoController.jn0 ? await WuWaGoController.jn0.Start(t) ? (await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(24); WuWaGoController.D2d = e, WuWaGoController.SwitchStage(2), await WuWaGoController.jn0.WaitPlayIntroAsync(), WuWaGoController.SwitchStage(3), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "GamePlayMode启动失败", ["playMode", t.PlayMode]), WuWaGoController.hw0(), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "初始化GamePlayMode失败", ["playMode", t.PlayMode]), WuWaGoController.hw0(), 1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "初始化数据失败", ["key", r.Key]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "StartGame失败，找不到关卡数据配置"), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "StartGame失败，找不到原点位置实体配置"), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "找不到玩法中心实体配置", ["pbDataId", o]), 1)))
    }
    static async PlayPlayTipCinematicAsync()
    {
        await WuWaGoController.jn0.PlayPlayTipCinematicAsync()
    }
    static RequestInterruptPlayTipCinematic()
    {
        WuWaGoController.jn0?.RequestInterruptPlayTipCinematic()
    }
    static async RollbackToLastStepAsync()
    {
        await WuWaGoController.jn0?.RollbackToLastStepAsync()
    }
    static async RollbackToSavePointAsync()
    {
        await WuWaGoController.jn0?.RollbackToSavePointAsync()
    }
    static NotifyArrivedSavePoint(o)
    {
        WuWaGoController.jn0?.NotifyArrivedSavePoint(o)
    }
    static IsRollbackAvailable()
    {
        return WuWaGoController.jn0?.IsRollbackAvailable() ?? !1
    }
    static IsDamageBatchActive()
    {
        return WuWaGoController.jn0?.IsDamageBatchActive() ?? !1
    }
    static CanUsePlayTip()
    {
        return WuWaGoController.jn0?.CanUsePlayTip() ?? !1
    }
    static SetMainControlInputAccepting(o)
    {
        WuWaGoController.jn0?.SetMainControlInputAccepting(o)
    }
    static tLC(o)
    {
        var e, r, a;
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "InitOriginPos"), o.Transform) return e = Transform_1.Transform.Create();
        r = o.Transform;
        e.SetLocation(Vector_1.Vector.Create(r.Pos?.X ?? 0, r.Pos?.Y ?? 0, r.Pos?.Z ?? 0));
        a = Rotator_1.Rotator.Create(r.Rot?.Y ?? 0, r.Rot?.Z ?? 0, r.Rot?.X ?? 0);
        e.SetRotation(a.Quaternion());
        e.SetScale3D(Vector_1.Vector.Create(r.Scale?.X ?? 1, r.Scale?.Y ?? 1, r.Scale?.Z ?? 1)), e;
        Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "获取OriginEntity实体Transform失败", ["pbDataId", o.Id])
    }
    static On0(o)
    {
        var e = (0, IComponent_1.getComponent)(o.ComponentsData, "WuWaGoComponent")?.WuWaGoEntity;
        if (e)
        {
            var r = WuWaGoLevelCsvByKey_1.configWuWaGoLevelCsvByKey.GetConfig(e.LevelKey);
            if (r) return {
                Key: e.LevelKey,
                GridDatas: JSON.parse(r.GridDatas),
                LevelEntityIds: e.LevelEntityIds,
                RoleInfos: JSON.parse(r.RoleList)
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "读取LevelKey数据失败", ["key", e.LevelKey])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "获取OriginEntity实体配置失败", ["pbDataId", o.Id])
    }
    static $n0(o)
    {
        let e = void 0;
        return e = 0 === o ? new WuWaGoNormalGameMode_1.WuWaGoNormalGameMode : e
    }
    static OnRegisterNetEvent()
    {}
    static OnUnRegisterNetEvent()
    {}
    static sCe()
    {}
    static aCe()
    {}
    static OnTick(o)
    {
        3 === ModelManager_1.ModelManager.WuWaGoModel?.GameData?.Stage && this.jn0?.Tick(o)
    }
    static SwitchStage(o)
    {
        ModelManager_1.ModelManager.WuWaGoModel.GameData.Stage = o, WuWaGoController.CLC(o)
    }
    static async CLC(o)
    {
        switch (o)
        {
            case 1:
                break;
            case 2:
                WuWaGoController.jn0?.OnEnterIntro();
                break;
            case 3:
                WuWaGoController.jn0?.OnEnterRunning();
                break;
            case 4:
                await WuWaGoController.bd0(ModelManager_1.ModelManager.WuWaGoModel.GameData.IsWin), WuWaGoController.SwitchStage(5);
                break;
            case 5:
                await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(24, 3), WuWaGoController.hw0(), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(24)
        }
    }
    static async bd0(o)
    {
        o = o ? 5 : 4;
        ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(o);
        WuWaGoController.k3p = GenericPromptDefine_1.genericPromptView[o];
        WuWaGoController.q3p = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnViewShow, WuWaGoController.G3p), await WuWaGoController.q3p.Promise
    }
    static hw0()
    {
        WuWaGoController.jn0?.End();
        WuWaGoController.jn0 = void 0;
        WuWaGoController.D2d = void 0;
        WuWaGoController.WDv = void 0, WuWaGoGlobal_1.WuWaGoGlobal.ClearSettingData(), ModelManager_1.ModelManager.WuWaGoModel.ResetGameData()
    }
    static Wvv(o)
    {
        var e = new LogReportDefine_1.WuWaGoGameplayEnterEvent;
        e.i_level_play_id = o, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "玩法开始埋点上报", ["i_level_play_id", e.i_level_play_id])
    }
    static Kvv(o, e)
    {
        var r = new LogReportDefine_1.WuWaGoGameplayFinishEvent;
        r.i_level_play_id = o.OriginPosEntityId;
        r.i_result_type = e ? 1 : 0;
        r.savepoint_count = o.VisitedProgressGridIds.size;
        r.back_count = o.BackCount;
        r.reset_count = o.ResetCount;
        r.tip_count = o.TipCount, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "玩法结束埋点上报", ["i_level_play_id", r.i_level_play_id], ["i_result_type", r.i_result_type], ["savepoint_count", r.savepoint_count], ["back_count", r.back_count], ["reset_count", r.reset_count], ["tip_count", r.tip_count])
    }
}(exports.WuWaGoController = WuWaGoController).jn0 = void 0;
WuWaGoController.k3p = void 0;
WuWaGoController.q3p = void 0;
WuWaGoController.D2d = void 0;
WuWaGoController.WDv = void 0;
WuWaGoController.EndGameplay = o =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "EndGameplay", ["isWin", o]), void 0 === WuWaGoController.WDv && (WuWaGoController.WDv = WuWaGoTimeStop_1.WuWaGoTimeStop.Begin("EndGameplay"));
    WuWaGoController.SetMainControlInputAccepting(!1);
    var e = ModelManager_1.ModelManager.WuWaGoModel.GameData;
    e = (e.IsWin = o, WuWaGoController.Kvv(e, o), WuWaGoController.SwitchStage(4), WuWaGoController.D2d);
    WuWaGoController.D2d = void 0, e?.(o)
};
WuWaGoController.G3p = o =>
{
    o === WuWaGoController.k3p && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnViewShow, WuWaGoController.G3p); WuWaGoController.k3p = void 0, TimerSystem_1.TimerSystem.Delay(() =>
    {
        WuWaGoController.q3p?.SetResult();
        WuWaGoController.q3p = void 0
    }, 2e3))
};
//# sourceMappingURL=WuWaGoController.js.map
