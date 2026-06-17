"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ScorePanel = void 0;
const UE = require("ue"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FarmGoldController_1 = require("../../../Activity/ActivityContent/FarmGold/FarmGoldController"),
    BossPilingScoreItem_1 = require("../ScoreItem/BossPilingScoreItem"),
    DreamLinkScoreItem_1 = require("../ScoreItem/DreamLinkScoreItem"),
    FarmGoldScoreItem_1 = require("../ScoreItem/FarmGoldScoreItem"),
    LinkScoreItem_1 = require("../ScoreItem/LinkScoreItem"),
    RogueScoreItem_1 = require("../ScoreItem/RogueScoreItem"),
    ShipTowerScoreItem_1 = require("../ScoreItem/ShipTowerScoreItem"),
    VisionArenaScoreItem_1 = require("../ScoreItem/VisionArenaScoreItem"),
    BattleChildViewPanel_1 = require("./BattleChildViewPanel");
class ScorePanel extends BattleChildViewPanel_1.BattleChildViewPanel {
        constructor() {
            super(...arguments), this.dul = new Map, this.zRl = void 0, this.J3l = void 0, this.Cul = (e, t) => {
                t && this.JRl(e)
            }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem]
            ]
        }
        async InitializeAsync() {
            var e, t;
            ModelManager_1.ModelManager.BattleLinkModel?.CheckInDreamLink() ? (await this.I1l(), await this.iel()) :
                ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() || 1 === ModelManager_1.ModelManager
                .CreatureModel.GetInstanceId() || ModelManager_1.ModelManager.BabelTowerModel
                .CheckInBattleBabelTower() || ControllerHolder_1.ControllerHolder.MapRogueController
                .CheckInMapRogueInstance() ? await this.ZRl(!0) : FarmGoldController_1.FarmGoldController
                .CheckInFarmGold() ? await this.Z3l() : ModelManager_1.ModelManager.ShipTowerModel
                .CheckInBattleShipTower() && ModelManager_1.ModelManager.ShipTowerModel.CheckIsScoreBattle() ?
                await this.CZc() : 55 === ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType &&
                await this.jWC();
            for ([e, t] of ModelManager_1.ModelManager.BattleScoreModel.GetScoreEnableMap()) t && this.JRl(e)
        }
        Reset() {
            this.dul.clear(), this.zRl = void 0, this.J3l = void 0, super.Reset()
        }
        OnBeforeDestroyImplement() {
            this.dul.clear(), this.zRl = void 0, this.J3l = void 0
        }
        AddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleScoreEnableChanged, this.Cul)
        }
        RemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleScoreEnableChanged, this.Cul)
        }
        JRl(e) {
            var t = ConfigManager_1.ConfigManager.BattleScoreConfig?.GetBattleScoreConfig(e);
            if (t) switch (t.Type) {
                case 6:
                    this.ZRl(!1);
                    break;
                case 8:
                    this.wI1(e)
            }
        }
        async ZRl(e = !0) {
            var t;
            this.zRl || (t = await this.NewDynamicChildViewByResourceId(this.RootItem, "UiItem_RogueScore",
                    RogueScoreItem_1.RogueScoreItem), this.dul.set("RogueScoreItem", t), this.zRl = t, e &&
                await t.HideAsync())
        }
        async Z3l() {
            var e;
            this.J3l || (e = await this.NewDynamicChildViewByResourceId(this.GetItem(0), "UiItem_FarmGoldScore",
                    FarmGoldScoreItem_1.FarmGoldScoreItem), this.dul.set("FarmGoldScoreItem", e), await (this
                    .J3l = e)
                .ShowAsync(), e.IsScoreEnable = !0)
        }
        async I1l() {
            var e = await this.NewDynamicChildViewByResourceId(this.RootItem, "UiItem_RogueScoreC",
                DreamLinkScoreItem_1.DreamLinkScoreItem);
            this.dul.set("DreamLinkScoreItem", e), await e.HideAsync()
        }
        async iel() {
            var e = await this.NewDynamicChildViewByResourceId(this.RootItem, "UiItem_RogueScoreB", LinkScoreItem_1
                .LinkScoreItem);
            this.dul.set("LinkScoreItem", e), await e.HideAsync()
        }
        async CZc() {
            var e = await this.NewDynamicChildViewByResourceId(this.RootItem, "UiItem_BurningTide",
                ShipTowerScoreItem_1.ShipTowerScoreItem);
            this.dul.set("ShipTowerScoreItem", e), await e.HideAsync()
        }
        async jWC() {
            var e = await this.NewDynamicChildViewByResourceId(this.RootItem, "UiItem_BossPilingGameScore",
                BossPilingScoreItem_1.BossPilingScoreItem);
            this.dul.set("BossPilingScoreItem", e), await e.HideAsync()
        }
        async wI1(e) {
            if (this.dul.has("VisionArenaScoreItem")) {
                const t = this.dul.get("VisionArenaScoreItem");
                return t.IsScoreEnable || t.IsShowOrShowing ? void 0 : (await t.ShowAsync(), void(t
                    .IsScoreEnable = !0))
            }
            const t = await this.NewDynamicChildViewByResourceId(this.RootItem, "UiItem_VisionScoreA",
                VisionArenaScoreItem_1.VisionArenaScoreItem, !1, e);
            this.dul.set("VisionArenaScoreItem", t), await t.ShowAsync(), t.IsScoreEnable = !0
        }
        OnShowBattleChildViewPanel(e) {
            if (e)
                for (const t of this.dul.values()) t.OnShowFirstTime()
        }
        OnTickBattleChildViewPanel(e) {
            ScorePanel.Ult.Start();
            for (const t of this.dul.values()) t.IsScoreEnable && t.OnTick(e);
            ScorePanel.Ult.Stop()
        }
        GetGuideUiItemAndUiItemForShowEx(e) {
            return 0 !== e.length && (e = this.dul.get("ShipTowerScoreItem")
                ?.GetGuideUiItem("0")) ? [e, e] : void 0
        }
    }(exports.ScorePanel = ScorePanel)
    .Ult = Stats_1.Stat.Create("[BattleView]ScorePanelTick");
//# sourceMappingURL=ScorePanel.js.map
