"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FunctionModel = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
ConfigCommon_1 = require("../../../Core/Config/ConfigCommon");
FunctionConditionByFunctionId_1 = require("../../../Core/Define/ConfigQuery/FunctionConditionByFunctionId");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LevelGeneralCommons_1 = require("../../LevelGamePlay/LevelGeneralCommons");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityDirectTrainHelper_1 = require("../Activity/ActivityContent/DirectTrain/ActivityDirectTrainHelper");
UiBlueprintFunctionLibrary_1 = require("../BpBridge/UiBlueprintFunctionLibrary");
ChannelController_1 = require("../Channel/ChannelController");
FeatureRestrictionTemplate_1 = require("../Common/FeatureRestrictionTemplate");
FunctionInstance_1 = require("./View/FunctionInstance");
class FunctionModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.I7t = new Map;
        this.T7t = [];
        this.L7t = new Map;
        this.D7t = () => ModelManager_1.ModelManager.ActivityModel.GetIfShowActivity();
        this.R7t = () => ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowCustomerService();
        this.U7t = () => ChannelController_1.ChannelController.CheckKuroStreetOpen();
        this.Wtl = () => ModelManager_1.ModelManager.MailBindModel.CheckGlobalMailBindOpen();
        this.Nvu = () => ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsProOpen;
        this.mqm = () => !FeatureRestrictionTemplate_1.FeatureRestrictionTemplate.TemplateForPioneerClient.Check()
    }
    OnInit()
    {
        return this.L7t.set(10053; this.D7t);
        this.L7t.set(10028; this.R7t);
        this.L7t.set(10058; this.U7t);
        this.L7t.set(10072; this.Wtl);
        this.L7t.set(10095; this.Nvu);
        this.L7t.set(10086; this.mqm), !0
    }
    SetFunctionOpenInfo(e)
    {
        for (const t of e.VUs)
        {
            var n = new FunctionInstance_1.FunctionInstance(t.o5n, t.s5n);
            n = (this.I7t.set(t.s5n, new FunctionInstance_1.FunctionInstance(t.o5n, t.s5n)); n.GetIsOpen());
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFunctionOpenSet, t.s5n, n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Functional", 10, "功能数据添加", ["Id", t.s5n], ["IsOpen", n])
        }
    }
    UpdateFunctionOpenInfo(e)
    {
        for (const r of e.VUs)
        {
            var n;
            t = this.I7t.get(r.s5n);
            t ? (t.SetFlag(r.o5n); n = ((t = t.GetIsOpen()) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Functional", 10, "功能数据更新", ["Id", r.s5n]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFunctionOpenUpdate, r.s5n, t), FunctionConditionByFunctionId_1.configFunctionConditionByFunctionId.GetConfig(r.s5n)), !t || 1 !== n.ShowUIType || ModelManager_1.ModelManager.SundryModel.IsBlockTips || e.YU1 || this.T7t.push(n), ModelManager_1.ModelManager.SundryModel.IsBlockTips && Log_1.Log.CheckInfo() && Log_1.Log.Info("Functional", 10, "[UpdateFunctionOpenInfo]用了GM屏蔽功能开启界面显示")) : Log_1.Log.CheckError() && Log_1.Log.Error("Functional", 10, "当前刷新的功能id不在功能列表中", ["功能Id", r.s5n])
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFunctionOpenUpdateNotify)
    }
    UpdateFunctionOpenLockByBehaviorTree(e, n)
    {
        var t = this.I7t.get(e);
        t ? (t.SetIsLockByBehaviorTree(n), Log_1.Log.CheckInfo() && Log_1.Log.Info("Functional", 10, "[UpdateFunctionOpenLockByBehaviorTree]行为树执行了系统功能的启用/禁用", ["功能ID", e], ["是否禁用", n])) : Log_1.Log.CheckError() && Log_1.Log.Error("Functional", 10, "[BehaviorTree]当前的功能id不在功能列表中", ["功能Id", e])
    }
    RefreshInfoManualState(e)
    {
        for (const r of e)
        {
            var n;
            t = this.I7t.get(r);
            t ? (n = FunctionConditionByFunctionId_1.configFunctionConditionByFunctionId.GetConfig(r); t.GetIsOpen() && !ModelManager_1.ModelManager.SundryModel.IsBlockTips && this.T7t.push(n), Log_1.Log.CheckInfo() && Log_1.Log.Info("Functional", 10, "手动开启功能开启界面成功", ["FunctionId", r]), ModelManager_1.ModelManager.SundryModel.IsBlockTips && Log_1.Log.CheckInfo() && Log_1.Log.Info("Functional", 10, "[RefreshInfoManualState]用了GM屏蔽功能开启界面显示")) : Log_1.Log.CheckError() && Log_1.Log.Error("Functional", 10, "当前刷新的功能id不在功能列表中", ["功能Id", r])
        }
    }
    PopNewOpenFunctionList()
    {
        var e;
        if (this.IsExistNewOpenFunction()) return e = this.T7t[0];
        this.T7t.splice(0, 1), e
    }
    IsExistNewOpenFunction()
    {
        return 0 < this.T7t.length
    }
    ClearNewOpenFunctionList()
    {
        this.T7t = []
    }
    GetNewOpenFunctionIdList()
    {
        var e = [];
        for (const n of this.T7t) e.push(n.FunctionId);
        return e
    }
    get PlayerId()
    {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId()
    }
    GetPlayerName()
    {
        if (Info_1.Info.IsPlayInEditor)
        {
            var e = UiBlueprintFunctionLibrary_1.UiBlueprintFunctionLibrary.TestSceneLoadPlayer();
            if (e) return e
        }
        return ModelManager_1.ModelManager.PlayerInfoModel.GetStringPropById(7)
    }
    GetPlayerLevel()
    {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(0)
    }
    GetPlayerExp()
    {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(1)
    }
    GetPlayerCashCoin()
    {
        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(13);
        return e ? e.toString() : "0"
    }
    GetWorldPermission()
    {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(14)
    }
    GetFunctionHitTextId(e)
    {
        e = FunctionConditionByFunctionId_1.configFunctionConditionByFunctionId.GetConfig(e);
        if (e)
        {
            e = e.OpenConditionId;
            if (0 !== e) return LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e)
        }
    }
    IsOpen(e)
    {
        return 0 === e || !!(e = this.I7t.get(e)) && e.GetIsOpen()
    }
    IsLimit(e)
    {
        var n = this.I7t.get(e);
        t = ModelManager_1.ModelManager.CreatureModel?.GetInstanceId();
        if (t && n && (ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(t))?.FuncLimit?.includes(e)) return !0;
        return !1
    }
    IsShow(e)
    {
        e = this.I7t.get(e);
        return !!e && e.GetIsShow()
    }
    IsLockByBehaviorTree(e)
    {
        return 0 !== e && !!(e = this.I7t.get(e)) && e.GetIsLockByBehaviorTree()
    }
    GetFunctionInstance(e)
    {
        return this.I7t.get(e)
    }
    GetShowFunctionIdList()
    {
        var e = new Array;
        n = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.FunctionConfig.GetAllFunctionList());
        n.sort((e, n) =>
        {
            var t = e.SortIndex - n.SortIndex;
            return 0 != t ? t : e.FunctionId - n.FunctionId
        });
        for (const o of n)
        {
            var t;
            r = this.I7t.get(o.FunctionId);
            r && (t = !(t = this.L7t.get(o.FunctionId)) || t(); r.GetIsOpen()) && t && e.push(o.FunctionId)
        }
        return e
    }
    GetFunctionItemRedDotName(e)
    {
        if (!ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance()) switch (e)
        {
            case 10001:
                return "FunctionRole";
            case 10003:
                return "FunctionCalabash";
            case 10011:
                return "FunctionFriend";
            case 10009:
                return "FunctionGacha";
            case 10022:
                return "FunctionTutorial";
            case 10023:
                return "FunctionAdventure";
            case 10029:
                return "InfluenceReputation";
            case 10041:
                return "RoleHandBook";
            case 10013:
                return "Achievement";
            case 10040:
                return "BattlePass";
            case 10002:
                return "FunctionInventory";
            case 10053:
                return "ActivityEntrance";
            case 10010:
                return "FunctionPayShop";
            case 10004:
                return "FunctionViewQuestBtn";
            case 10028:
                return "CustomerService";
            case 10026:
                return "FunctionPhantomExploreSet";
            case 10072:
                return "FunctionMailBind";
            case 10058:
                return "FunctionKuroStreet";
            case 10015:
                return "FunctionMap";
            case 10095:
                return "ActivityDirectTrainProEntry";
            case 10086:
                return "Introduction";
            case 10130:
                return "FunctionPhoneMsg";
            case 10133:
                return "FunctionWeatherCentral";
            case 10098:
                return "FunctionMotorDevelop";
            case 10131:
                return "Infrastructure";
            case 10150:
                return "VillageInfr";
            case 10140:
                return "FeedbackReward";
            case 10156:
                return "SheriffMap"
        }
    }
    RedDotFunctionPhantomCondition()
    {
        return !1
    }
}
exports.FunctionModel = FunctionModel;
//# sourceMappingURL=FunctionModel.js.map
