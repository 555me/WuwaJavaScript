"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
StateRef_1 = require("../../../../../Core/Utils/Audio/StateRef");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
ModelManager_1 = require("../../../../Manager/ModelManager");
LoginDefine_1 = require("../../../Login/Data/LoginDefine");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
RoverlikeActionData_1 = require("./Data/RoverlikeActionData");
RoverlikeInstanceData_1 = require("./Data/RoverlikeInstanceData");
RoverlikeDefine_1 = require("./RoverlikeDefine");
RoverlikeActionStack_1 = require("./View/Action/RoverlikeActionStack");
RoverlikeActionSubViewManager_1 = require("./View/Action/RoverlikeActionSubViewManager");
class RoverlikeModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Bao = new StateRef_1.StateRef("game_rogue_room_type", "none");
        this.InstanceData = void 0;
        this.bSv = new Map;
        this.Gqv = 0;
        this.ActionData = void 0;
        this.ActionStack = void 0;
        this.ActionSubViewManager = void 0;
        this.HasNewSettle = !1;
        this.Riy = [];
        this.kLc = 0;
        this.PUv = 0
    }
    get CurRoomMusicState()
    {
        return this.Bao.State
    }
    set CurRoomMusicState(e)
    {
        this.Bao.State = e ?? "none", Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 38, "[俯视角肉鸽] 音乐信息变更", ["State", e])
    }
    CreateInstanceData()
    {
        this.ClearInstanceData();
        this.InstanceData = RoverlikeInstanceData_1.RoverlikeInstanceData.Create()
    }
    ClearInstanceData()
    {
        this.InstanceData && (this.InstanceData.Clear(); this.InstanceData = void 0);
        this.ClearActionData();
        this.ClearFloatText()
    }
    GetMainRoleId()
    {
        return ModelManager_1.ModelManager.WorldLevelModel.Sex === LoginDefine_1.ELoginSex.Boy ? RoverlikeDefine_1.ROVERLIKE_ROLE_ID_MALE : RoverlikeDefine_1.ROVERLIKE_ROLE_ID_FEMALE
    }
    GetCurrency(e)
    {
        return this.bSv.get(e) ?? 0
    }
    get GoldItemId()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        if (e) return e.GetParamConfig().InsideCurrencyItemId
    }
    get Gold()
    {
        return this.GoldItemId ? this.bSv.get(this.GoldItemId) ?? 0 : 0
    }
    UpdateCurrency(e)
    {
        for (const t of e ?? []) this.UpdateCurrencyByItemId(t.L8n, t.m9n)
    }
    UpdateCurrencyByItemId(e, t)
    {
        this.bSv.set(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerCurrencyChange, e)
    }
    SetCurrentRunRoleTypeId(e)
    {
        this.Gqv = e
    }
    SaveLastPassRoleTypeId()
    {
        this.Gqv <= 0 || (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueLastPassRoleType; this.Gqv), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 100, "[俯视角肉鸽] 记录通关属性", ["RoleTypeId";
this.Gqv]))
    }
    GetLastPassRoleTypeId()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoverRogueLastPassRoleType) ?? 0
    }
    CreateActionData()
    {
        this.ClearActionData();
        this.ActionData = new RoverlikeActionData_1.RoverlikeActionData;
        this.ActionSubViewManager = new RoverlikeActionSubViewManager_1.RoverlikeActionSubViewManager;
        this.ActionStack = new RoverlikeActionStack_1.RoverlikeActionStack
    }
    ClearActionData()
    {
        this.ActionData && (this.ActionData.Clear(); this.ActionData = void 0);
        this.ActionSubViewManager && (this.ActionSubViewManager.Dispose(); this.ActionSubViewManager = void 0);
        this.ActionStack && (this.ActionStack.Clear(); this.ActionStack = void 0)
    }
    get NeedOpenMainView()
    {
        var e = this.HasNewSettle;
        return this.HasNewSettle = !1, e
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return this.ClearInstanceData(), !0
    }
    EnqueueFloatText(e)
    {
        for (const t of e) this.Riy.push(t)
    }
    get IsFloatTextEmpty()
    {
        return this.Riy.length <= 0
    }
    ShiftFloatText()
    {
        return this.Riy.shift()
    }
    ClearFloatText()
    {
        this.Riy.length = 0
    }
    UpdateReviveTimes(e, t)
    {
        this.kLc = e;
        this.PUv = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 68, "[俯视角肉鸽] 复活次数更新", ["ReviveTimes", e], ["ReviveTimesMax", t])
    }
    ConsumeReviveTimes()
    {
        return 0 < this.kLc && (--this.kLc, !0)
    }
    HasReviveTimes()
    {
        return 0 < this.kLc
    }
    GetReviveTimes()
    {
        return this.kLc
    }
    GetReviveTimesMax()
    {
        return this.PUv
    }
}
exports.RoverlikeModel = RoverlikeModel;
//# sourceMappingURL=RoverlikeModel.js.map
