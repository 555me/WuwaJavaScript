"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    ItemUseLogic_1 = require("../Inventory/ItemUseLogic"),
    RouletteDefine_1 = require("./Data/RouletteDefine"),
    RouletteFunctionOpenController_1 = require("./RouletteFunctionOpenController"),
    RouletteAssemblyViewProxy_1 = require("./ViewProxy/RouletteAssemblyViewProxy");
class RouletteController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return InputManager_1.InputManager.RegisterOpenViewFunc("PhantomExploreSetView", RouletteController
            .YHt), !0
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(17973, e => {
            e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "推送探索技能设置更新信息"), e = e.$Ps,
                ModelManager_1.ModelManager.ExploreModel.SetDefaultExploreSkillId(e), ModelManager_1
                .ModelManager.RouletteModel.CurrentExploreSkillId = e)
        }), Net_1.Net.Register(15986, e => {
            e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "推送当前轮盘保存的数据"), ModelManager_1
                .ModelManager.RouletteModel.UpdateRouletteData(e.HPs))
        }), Net_1.Net.Register(24974, e => {
            e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "推送探索技能解锁", ["Id", e.r5n]),
                ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkill(e.r5n))
        }), Net_1.Net.Register(16541, e => {
            if (e) {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "推送所有已解锁的探索技能及当前装备的探索技能"),
                    ModelManager_1.ModelManager.RouletteModel.CreateAllUnlockExploreSkill(e.VPs),
                    ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId = e.$Ps;
                e = e.Sna;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "新解锁探索技能", ["NewUnlock", e]);
                for (const t of e) ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkill(t)
            }
        })
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(17973), Net_1.Net.UnRegister(15986), Net_1.Net.UnRegister(24974), Net_1.Net
            .UnRegister(16541)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUseSkill, this.T0o), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnItemUse, this.L0o), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnUseBuffItem, this.L0o), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnMapExploreToolPlaceNumUpdated, this.D0o), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRefreshTempFishingPointNum, this.p8_), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill, this.T0o), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnItemUse, this.L0o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnUseBuffItem, this.L0o), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnMapExploreToolPlaceNumUpdated, this.D0o), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnRefreshTempFishingPointNum, this.p8_), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    static ExploreSkillSetRequest(e, t, o = !1) {
        if (this.CheckCanExploreSkillEquip(e)) {
            const n = ModelManager_1.ModelManager.RouletteModel.GetCurrentExploreRouletteListData();
            var r;
            !n.IsExploreSkillIdAllowEquip(e) || void 0 === (r = ModelManager_1.ModelManager.RouletteModel
                    .OnSettingExploreSkillIdList.at(-1)) && ModelManager_1.ModelManager.RouletteModel
                .CurrentExploreSkillId === e || r === e ? t?.(!1) : (ModelManager_1.ModelManager.RouletteModel
                    .OnSettingExploreSkillIdList.push(e), (r = new Protocol_1.Aki.Protocol.Cts)
                    .r5n = e, r.T0a = o, r.o6s = RouletteDefine_1.rouletteTypeDefine[n.RouletteType], Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Phantom", 37, "请求设置探索技能", ["skillId", e], ["RouletteType", n
                        .RouletteType
                    ]), Net_1.Net.Call(26867, Protocol_1.Aki.Protocol.Cts.create(r), e => {
                        ModelManager_1.ModelManager.RouletteModel.OnSettingExploreSkillIdList.shift(), e ? e
                            .G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                                .RouletteModel.CurrentExploreSkillId = e.r5n, n.EquipExploreSkillIdServer =
                                e.r5n, t?.(!0)) : (t?.(!1), ControllerHolder_1.ControllerHolder
                                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 25083)) : t?.(!1)
                    }))
        } else t?.(!1)
    }
    static SaveRouletteDataRequest(e, t) {
        var o = Protocol_1.Aki.Protocol.vts.create(),
            r = new Protocol_1.Aki.Protocol.s6s;
        r.KHn = e.RouletteIdList, r.QHn = e.ExtraItemId, r.$Ps = e.EquipExploreSkillId, o.TGm = r, o.o6s =
            RouletteDefine_1.rouletteTypeDefine[e.RouletteType], Net_1.Net.Call(15340, o, e => {
                e ? e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (e.TGm && ModelManager_1.ModelManager
                    .RouletteModel.UpdateRouletteDataByType(e.o6s, e.TGm), t?.(!0)) : (
                    ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n,
                        18777), t?.(!1)) : t?.(!1)
            })
    }
    static SaveExploreRouletteExtraItemId(e, t) {
        var o = ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(0)
            .GetRouletteListSaveData();
        o.ExtraItemId = e, this.SaveRouletteDataRequest(o, t)
    }
    static TrySetExtraItemIdForReplace(e) {
        return ModelManager_1.ModelManager.RouletteModel.RouletteListDataMap.get(0)
            .SetExtraItemIdReplace(e)
    }
    static FunctionOpenRequest(e) {
        0 !== e && void 0 !== e && (e = ModelManager_1.ModelManager.RouletteModel.GetFuncDataByFuncId(e)) && (
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "轮盘请求打开界面", ["Function Id", e
                .UnlockCondition
            ]), e.UnlockCondition ? ControllerHolder_1.ControllerHolder.FunctionController
            .OpenFunctionRelateView(e.UnlockCondition) : RouletteFunctionOpenController_1
            .RouletteFunctionOpenController.OpenRelateView(e.FuncId))
    }
    static EquipItemSetRequest(e, t, o = 0) {
        ModelManager_1.ModelManager.RouletteModel.IsEquipItemSelectOn ? RouletteController
            .RefreshExploreSkillButton() : (ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(3001, o,
                "EquipItemSetRequest"), RouletteController.ExploreSkillSetRequest(3001, t))
    }
    static RefreshExploreSkillButton() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangeSelectedExploreId), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh, 7), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Phantom", 37, "刷新探索技能按钮表现")
    }
    static OnUseEquipItem() {
        var e = ModelManager_1.ModelManager.RouletteModel.CurrentEquipItemId;
        if (ModelManager_1.ModelManager.RouletteModel.IsEquipItemSelectOn) {
            if (ControllerHolder_1.ControllerHolder.SpecialItemController.IsSpecialItem(e)) return t =
                ConfigManager_1.ConfigManager.SpecialItemConfig.GetConfig(e), ControllerHolder_1
                .ControllerHolder.GameModeController.IsInInstance() && !t.UseInstance ?
                void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById(
                    "CanNotUseInstance") : (ControllerHolder_1.ControllerHolder.InventoryController
                    .RequestItemUse(e, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37,
                        "请求使用特殊道具", ["道具Id", e]), void ModelManager_1.ModelManager.RouletteModel
                    .SendExploreToolItemUseLogData(e));
            if (ConfigManager_1.ConfigManager.BuffItemConfig.IsBuffItem(e)) {
                var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem;
                if (!t) return;
                ItemUseLogic_1.ItemUseLogic.TryUseBuffItem(e, 1, !0, t.GetConfigId)
            } else ControllerHolder_1.ControllerHolder.InventoryController.TryUseItem(e, 1);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "请求使用普通道具", ["道具Id", e]), ModelManager_1
                .ModelManager.RouletteModel.SendExploreToolItemUseLogData(e)
        }
    }
    static OpenEmptyTips() {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(143);
        e.FunctionMap.set(2, () => {
            RouletteController.OpenAssemblyView(0, RouletteDefine_1.DEFAULT_ITEM_ROULETTE_GRID_INDEX,
                3001)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("PhantomExploreView", RouletteController.iVe,
            "RouletteController.CanOpenView"), UiManager_1.UiManager.AddOpenViewCheckFunction(
            "PhantomExploreSetView", RouletteController.U0o, "RouletteController.CanOpenSetView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("PhantomExploreView", RouletteController.iVe),
            UiManager_1.UiManager.RemoveOpenViewCheckFunction("PhantomExploreSetView", RouletteController.U0o)
    }
    static GetCurrentRouletteMainViewProxy() {
        return ModelManager_1.ModelManager.RouletteModel.GetCurrentExploreRouletteListData()
            .GetRouletteMainViewProxy()
    }
    static OpenRouletteMainView(e) {
        UiManager_1.UiManager.OpenView("PhantomExploreView", e)
    }
    static OpenAssemblyView(e = 0, t, o, r) {
        var n;
        return UiManager_1.UiManager.IsViewOpen("PhantomExploreSetView") || ((n =
                new RouletteAssemblyViewProxy_1.RouletteAssemblyViewProxy)
            .OpenParam = {
                RouletteType: e,
                SelectGridId: r,
                SelectGridIndex: t,
                EndSwitchSkillId: o
            }, UiManager_1.UiManager.OpenView("PhantomExploreSetView", n)), !1
    }
    static CheckCanExploreSkillEquip(e) {
        var t = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e);
        return !!t && (3001 !== e || 0 !== ModelManager_1.ModelManager.RouletteModel.CurrentEquipItemId) && t
            .CanEquip
    }
}
exports.RouletteController = RouletteController, (_a = RouletteController)
    .YHt = () => {
        RouletteController.OpenAssemblyView()
    }, RouletteController.D0o = (e, t) => {
        ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId === e && RouletteController
            .RefreshExploreSkillButton()
    }, RouletteController.p8_ = () => {
        1018 === ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId && RouletteController
            .RefreshExploreSkillButton()
    }, RouletteController.qdi = (e, t) => {
        RouletteController.L0o(e);
        var o = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId,
            o = ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkillDataMap.get(o);
        o && (o = o.Cost) && 0 < o.size && ([o] = o.keys(), o === e) && RouletteController.RefreshExploreSkillButton()
    }, RouletteController.L0o = e => {
        e === ModelManager_1.ModelManager.RouletteModel.CurrentEquipItemId && (0 === ModelManager_1.ModelManager
            .InventoryModel.GetItemCountByConfigId(e) ? _a.SaveExploreRouletteExtraItemId(0) : RouletteController
            .RefreshExploreSkillButton())
    }, RouletteController.T0o = (e, t, o) => {
        ControllerHolder_1.ControllerHolder.RouletteExploreSkillController.UseExploreSkillId(e, t)
    }, RouletteController.iVe = (e, t) => {
        var o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return !(!o || !o.Entity) && t.CanOpenView()
    }, RouletteController.U0o = (e, t) => {
        var o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return !(!o || !o.Entity) && t.CanOpenView()
    };
//# sourceMappingURL=RouletteController.js.map
