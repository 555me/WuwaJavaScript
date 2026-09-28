"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoadingModel = void 0;
const Queue_1 = require("../../../Core/Container/Queue");
CharacterDisplayStyleById_1 = require("../../../Core/Define/ConfigQuery/CharacterDisplayStyleById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
HonamiStoryLoadingChecker_1 = require("./Checker/HonamiStoryLoadingChecker");
LordGymLoadingChecker_1 = require("./Checker/LordGymLoadingChecker");
RecallInstanceLoadingChecker_1 = require("./Checker/RecallInstanceLoadingChecker");
LoadingController_1 = require("./LoadingController");
LoadingDefine_1 = require("./LoadingDefine");
class LoadingModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.ScreenEffect = void 0;
        this.TargetTeleportId = 0;
        this.Tvi = 0;
        this.Ohi = 0;
        this.Lvi = !0;
        this.ypi = !1;
        this.Speed = 0;
        this.SpeedRate = 1;
        this.ReachHandleQueue = new Queue_1.Queue;
        this.CurrentProgress = 0;
        this.NextProgress = 0;
        this.Dvi = !1;
        this.Rvi = !1;
        this.dla = void 0;
        this.LoadingTexturePathOverride = void 0;
        this.Cla = void 0;
        this.gla = void 0;
        this.gwm = [new HonamiStoryLoadingChecker_1.HonamiStoryLoadingChecker, new LordGymLoadingChecker_1.LordGymLoadingChecker, new RecallInstanceLoadingChecker_1.RecallInstanceLoadingChecker];
        this.BGc = void 0;
        this.Fu1 = void 0;
        this.etd = void 0;
        this.bx0 = void 0
    }
    get TipTime()
    {
        return this.Tvi || (this.Tvi = ConfigManager_1.ConfigManager.LoadingConfig.GetLoadingTipsTime());
        this.Tvi
    }
    get IsShowUidView()
    {
        return this.Lvi
    }
    set IsShowUidView(e)
    {
        e !== this.Lvi && (this.Lvi = e, LoadingController_1.LoadingController.UpdateUidViewShow())
    }
    set LastInstanceId(e)
    {
        this.Ohi = e
    }
    get LastInstanceId()
    {
        return this.Ohi
    }
    get IsLoading()
    {
        return this.ypi
    }
    SetIsLoading(e)
    {
        this.ypi !== e && ((this.ypi = e) ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnStartLoadingState) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFinishLoadingState))
    }
    get IsLoadingView()
    {
        return this.Dvi
    }
    SetIsLoadingView(e)
    {
        this.Dvi !== e && ((this.Dvi = e) ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOpenLoadingView) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCloseLoadingView))
    }
    SetIsLoginToWorld(e)
    {
        this.Rvi = e
    }
    GetIsLoginToWorld()
    {
        var e = this.Rvi;
        return this.Rvi = !1, e
    }
    SetLoadingTexturePath(e)
    {
        this.dla = e
    }
    GetLoadingTexturePath()
    {
        return this.dla
    }
    SetLoadingTitle(e)
    {
        this.Cla = e
    }
    GetLoadingTitle()
    {
        return this.Cla
    }
    SetLoadingTips(e)
    {
        this.gla = e
    }
    GetLoadingTips()
    {
        return this.gla
    }
    GetOpenLoadingViewName()
    {
        var e;
        return void 0 !== this.bx0 && this.bx0 === IAction_1.ECustomScreenLoading.Cyberpunk ? "CyberpunkLoadingView" : this.Fu1 ? "RoleLoadingView" : (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); this.Dd1(e, !0) || this.Dd1(this.LastInstanceId, !1) || "LoadingView")
    }
    Dd1(e, i)
    {
        if (!(e <= 0))
        {
            var t;
            o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
            if (o) return this.mpm(e) || (t = o.InstSubType, (t = LoadingDefine_1.dungeonToLoadingViewMap.get(t)) && (i || !t.IgnoreExitLoading) && (!t.Filter || t.Filter(e)) && (!t.WorldSubType || t.WorldSubType === o.WorldDungeonSubType) ? t.View : void 0)
        }
    }
    mpm(e)
    {
        for (const i of this.gwm)
            if (i.CanHandle(e)) return i.GetLoadingViewName(e)
    }
    SetLoadingConfig(e)
    {
        this.BGc = e
    }
    GetLoadingConfigId()
    {
        if (this.BGc)
        {
            if (this.BGc.length <= 0) return void(this.BGc = void 0);
            var e = [];
            for (const r of this.BGc)
            {
                var i = new Protocol_1.Aki.Protocol.aqc(r);
                t = TimeUtil_1.TimeUtil.GetServerTimeStamp();
                o = Number(MathUtils_1.MathUtils.LongToBigInt(i.cps));
                n = Number(MathUtils_1.MathUtils.LongToBigInt(i.dps));
                o <= t && t <= n && e.push(i.s5n)
            }
            return this.BGc = void 0, e
        }
    }
    SetRoleLoadingConfig(e)
    {
        e && (this.Fu1 = CharacterDisplayStyleById_1.configCharacterDisplayStyleById.GetConfig(e))
    }
    get RoleLoading()
    {
        return this.Fu1
    }
    ClearRoleLoadingInfo()
    {
        this.Fu1 = void 0
    }
    SetSpecifiedLoadingConfigId(e)
    {
        e && (e = ConfigManager_1.ConfigManager.LoadingConfig.GetLevelAreaById(e)) && (this.etd = e)
    }
    GetSpecifiedLoadingConfig()
    {
        return this.etd
    }
    ClearSpecifiedLoadingConfig()
    {
        this.etd = void 0
    }
    SetCustomLoadingViewType(e)
    {
        this.bx0 = e
    }
    GetCustomLoadingViewType()
    {
        return this.bx0
    }
    SetSpecialCustomLoadingInfo(e)
    {
        var e = e.Kum;
        e && (e = {
            LoadingId: e.Xum
        }, ModelManager_1.ModelManager.HonamiStoryModel.SetMainTaskLoadingData(e))
    }
    SetSpecialCustomLoadingInfoByConfig(e)
    {
        e.LoadingType && (e = {
            LoadingId: e.LoadingType.LoadingId
        }, ModelManager_1.ModelManager.HonamiStoryModel.SetMainTaskLoadingData(e))
    }
    OnClear()
    {
        return this.ypi = !1;
        this.Dvi = !1;
        this.bx0 = void 0;
        this.ReachHandleQueue.Clear(), !0
    }
}
exports.LoadingModel = LoadingModel;
//# sourceMappingURL=LoadingModel.js.map
