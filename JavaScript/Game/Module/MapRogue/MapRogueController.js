"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapRogueController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityPermanentRogueController_1 = require("../PermanentRogue/ActivityPermanentRogueController"),
    MapRogueExploreEndView_1 = require("./View/MapRogueExploreEndView");
class MapRogueController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return !0
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(17330, this.VGc), Net_1.Net.Register(26192, this.jGc), Net_1.Net.Register(17594, this
                .HGc), Net_1.Net.Register(28443, this.$Gc), Net_1.Net.Register(18046, this.A3c), Net_1.Net
            .Register(27295, this.To1), Net_1.Net.Register(29514, this.$N1)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(17330), Net_1.Net.UnRegister(26192), Net_1.Net.UnRegister(17594), Net_1.Net
            .UnRegister(28443), Net_1.Net.UnRegister(18046), Net_1.Net.UnRegister(27295), Net_1.Net.UnRegister(
                29514)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    static async RequestInstResultEnd() {
        var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId,
            e = (0 !== e && ActivityPermanentRogueController_1.ActivityPermanentRogueController
                .SetReturnToWorld(e), ModelManager_1.ModelManager.MapRogueModel.GameInfo),
            o = (e && (e.IsEnd = !0), new Protocol_1.Aki.Protocol.TEc),
            o = await Net_1.Net.CallAsync(21735, o);
        o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(o.Q4n, 22972), e && (e.IsEnd = !1)) : (ModelManager_1.ModelManager
            .MapRogueModel.ResetGameInfo(), o?.ZEc && UiManager_1.UiManager.OpenView(
                "RogueBattleSettleView", o.ZEc))
    }
    static RequestInstLeave() {
        var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
        0 !== e && ActivityPermanentRogueController_1.ActivityPermanentRogueController.SetReturnToWorld(e);
        const o = ModelManager_1.ModelManager.MapRogueModel.GameInfo;
        o && (o.IsEnd = !0), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
            .LeaveInstanceDungeonRequest()
            .then(e => {
                o && (o.IsEnd = e), e && ModelManager_1.ModelManager.MapRogueModel.ResetGameInfo()
            })
    }
    static RequestBackToMap(o) {
        var e = new Protocol_1.Aki.Protocol.CEc;
        Net_1.Net.Call(22268, e, e => {
            e ? e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 25207), o?.(!1)) : o?.(!0) : o?.(!
                1)
        })
    }
    static RequestMove(e, o) {
        var a = new Protocol_1.Aki.Protocol.fEc;
        a.DEc = {
            NEc: e,
            VEc: []
        }, Net_1.Net.Call(21753, a, e => {
            e ? e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29910), o?.(!1)) : o?.(!0) : o?.(!
                1)
        })
    }
    static RequestExecuteOp(e, o, a) {
        var r = new Protocol_1.Aki.Protocol.yEc;
        r.w5n = e, r.VB1 = o, Net_1.Net.Call(19869, r, e => {
            e ? (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 19965), a?.(!1)), a?.(!0),
                    ModelManager_1.ModelManager.MapRogueModel.GameInfo?.SetInteractAvailable(3, !0)) : a
                ?.(!1)
        })
    }
    static RequestExecuteOpMultiSelect(e, o, a) {
        var r = new Protocol_1.Aki.Protocol.yEc;
        r.w5n = e, r.iZu = o, Net_1.Net.Call(19869, r, e => {
            e ? (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 19965), a?.(!1)), a?.(!0),
                    ModelManager_1.ModelManager.MapRogueModel.GameInfo?.SetInteractAvailable(3, !0)) : a
                ?.(!1)
        })
    }
    static CheckInMapRogueInstance() {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(e))) || 34 !== e.InstSubType)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("MapRogueMainView", this.P3c,
            "MapRogueController.CanOpenMainView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("MapRogueMainView", this.P3c)
    }
    static OpenRogueTipsView(e, o, a, r) {
        o = {
            TextId: o,
            TextParam: a ?? [],
            FinishCallback: r
        };
        0 === e ? UiManager_1.UiManager.OpenView("MapRogueFloatTipsAView", o) : UiManager_1.UiManager.OpenView(
            "MapRogueFloatTipsBView", o)
    }
    static OpenRogueMenuView() {
        UiManager_1.UiManager.OpenView("RogueBattleMapSummaryView")
    }
    static OpenRogueFetterView(e) {
        e = {
            TabName: "RogueBattleMapSummaryFettersTabView",
            FetterId: e
        };
        UiManager_1.UiManager.OpenView("RogueBattleMapSummaryView", e)
    }
    static OpenExploreEnd(e = !1) {
        var o = new MapRogueExploreEndView_1.ExploreEndViewData;
        o.ExitToMap = e, UiManager_1.UiManager.OpenView("MapRogueExploreEndView", o)
    }
    static OpenExplore() {
        var e = new MapRogueExploreEndView_1.ExploreEndViewData;
        UiManager_1.UiManager.OpenView("MapRogueExploreView", e)
    }
    static OpenMapHelpView() {
        UiManager_1.UiManager.OpenView("RogueBattleMapHelpView")
    }
}
exports.MapRogueController = MapRogueController, (_a = MapRogueController)
    .jGc = e => {
        var o = {
            InstanceId: e.r6n,
            RandomSeed: e.nIc,
            MapGrids: ModelManager_1.ModelManager.MapRogueModel.CreateMapGridDataList(e.oIc, e.nIc),
            MapWidth: e.ZBc,
            MapHeight: e.ekc,
            PlayerGridIndex: e.c5n,
            MoodMin: e.rkc,
            MoodMax: e.ikc,
            InitMood: e.JBc,
            TeamLv: e.co1,
            InBattle: e.iWn,
            CurrencyItemId: e.tf1,
            MoodRuleId: e.um1,
            RoleLevel: e.Ebs,
            RoleMaxStar: e.PE1
        };
        ModelManager_1.ModelManager.MapRogueModel.ResetGameInfo(), ModelManager_1.ModelManager.MapRogueModel
            .RefreshGameInfo(o), e.vEc?.BEc && ModelManager_1.ModelManager.MapRogueModel.GenerateOpList(e.vEc.BEc), e
            .MEc && ModelManager_1.ModelManager.RogueBattleModel?.InitOptionData(e.MEc), e.EIc && ModelManager_1
            .ModelManager.RogueBattleModel?.InitGainData(e.EIc), e.uo1 && ModelManager_1.ModelManager.RogueBattleModel
            .InitFormationData(e.uo1), ModelManager_1.ModelManager.RogueBattleModel.MaxRoleStar = e.PE1
    }, MapRogueController.HGc = e => {
        var o = ModelManager_1.ModelManager.MapRogueModel.GameInfo;
        if (o) {
            for (const t of Object.keys(e.okc)) {
                var a = Number.parseInt(t),
                    r = e.okc[t];
                ModelManager_1.ModelManager.MapRogueModel.RefreshMapGridData(a, r)
            }
            void 0 !== e.hx1 && (o.PlayerGridIndex = e.hx1)
        }
    }, MapRogueController.$Gc = e => {
        ModelManager_1.ModelManager.MapRogueModel.GameInfo && (ModelManager_1.ModelManager.MapRogueModel.GameInfo
            .SetMood(e.JBc, e.sps, void 0, void 0, e.K9u), ModelManager_1.ModelManager.MapRogueModel.GameInfo
            .MoodRuleId = e.um1)
    }, MapRogueController.$N1 = e => {
        var o = ModelManager_1.ModelManager.MapRogueModel.GameInfo;
        o && o.SetMood(o.Mood, void 0, e.rkc, e.ikc)
    }, MapRogueController.A3c = e => {
        var o = ModelManager_1.ModelManager.MapRogueModel.GameInfo;
        if (o && (o.InBattle = e.iWn, !o.IsEnd)) {
            e.iWn ? o.HasBindView && (o.EnterBattleFlag = !0, UiManager_1.UiManager.CloseView("MapRogueMainView")) : o
                .HasBindView || UiManager_1.UiManager.OpenView("MapRogueMainView");
            for (const a of ModelManager_1.ModelManager.MapRogueModel.GetAllOpData()) a.BattleStateUpdate(e.iWn, o);
            if (!e.iWn)
                for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) r.Entity?.GetComponent(
                        44)
                    ?.StopAllSkills("RogueBattleStateUpdate")
        }
    }, MapRogueController.To1 = e => {
        ModelManager_1.ModelManager.MapRogueModel.GameInfo && (ModelManager_1.ModelManager.MapRogueModel.GameInfo
            .SetTeamLv(e.co1, e.sps), ModelManager_1.ModelManager.MapRogueModel.SetRoleLevel(e.Ebs))
    }, MapRogueController.FWe = () => {
        ModelManager_1.ModelManager.MapRogueModel.GameInfo && _a.CheckInMapRogueInstance() && ModelManager_1
            .ModelManager.MapRogueModel.ExecuteOpDataList()
    }, MapRogueController.VGc = e => {
        if (ModelManager_1.ModelManager.MapRogueModel.GameInfo) {
            for (const o of e.pIc) ModelManager_1.ModelManager.MapRogueModel.RemoveOpData(o);
            for (const a of e.CIc) ModelManager_1.ModelManager.MapRogueModel.UpdateOpData(a);
            for (const r of e.gIc) ModelManager_1.ModelManager.MapRogueModel.AddOpData(r);
            ModelManager_1.ModelManager.MapRogueModel.ExecuteOpDataList()
        }
    }, MapRogueController.P3c = () => {
        var e;
        return !!_a.CheckInMapRogueInstance() && !!(e = ModelManager_1.ModelManager.MapRogueModel.GameInfo) && !e
            .InBattle
    };
//# sourceMappingURL=MapRogueController.js.map
