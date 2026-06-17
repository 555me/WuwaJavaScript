"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCardShopItem = void 0;
const UE = require("ue"),
    IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    SurvivorsRogueLvNode_1 = require("../RogueFlow/View/Components/SurvivorsRogueLvNode"),
    SurvivorsRogueCardBase_1 = require("./SurvivorsRogueCardBase"),
    SurvivorsRogueCardDataFactory_1 = require("./SurvivorsRogueCardDataFactory"),
    SEQ_LIGHT = "Start",
    SEQ_CLOSE = "Close";
class SurvivorsRogueCardShopItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0, this.o6d = void 0, this.CardItem = void 0, this.Pe = void 0,
            this.GYd = !1, this.Twd = void 0, this.bwd = [], this.OnPurchaseBtnClickCallback = void 0, this
            .OnClickLockCallback = void 0, this.OnStateChangeCallback = void 0, this.U0n = !1, this.Rwd =
        () => {
                this.HasImportantNode() ? (this.n6d(!0), this.KJd()
                    .then(() => {
                        this.OnPurchaseBtnClickCallback?.(this.Pe)
                    })) : this.OnPurchaseBtnClickCallback?.(this.Pe)
            }, this.ahh = (t, e) => {
                this.OnClickLockCallback?.(this.Pe, e)
            }, this.oFe = (t, e) => {
                this.OnStateChangeCallback?.(this.Pe, 1 === e)
            }, this._ui = (t, e) => {
                1 !== e && this.Pwd(!0, !0)
            }, this.uui = (t, e) => {
                1 !== e && this.Pwd(!1, !0)
            }, this.wwd = () => {
                return new SurvivorsRogueLvNode_1.SurvivorsRogueLvNode
            }, this.Wpu = (t, e) => {
                "None" !== t || "PlayStart" !== e || this.Pe && !this.Pe.Y5n && this.SPe
                    ?.PlayOrReplaySequenceByName("Start")
            }, this.iFi = () => {
                var t;
                this.Pe && (t = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.GetCurrencyCount() >=
                    this.Pe.qN_, this.CardItem?.RefreshCost(this.Pe.qN_, !1, !this.Pe.O2s), this.GetButton(
                        1)
                    .SetSelfInteractive(t))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Rwd]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.o6d =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(8)), this.CardItem =
            new SurvivorsRogueCardBase_1.SurvivorsRogueCardBase, t.push(this.CardItem
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.Twd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), this
                .wwd), await Promise.all(t), this.CardItem.BindLockFunction(this.ahh), this.CardItem
            .BindOnStateChangeCallback(this.oFe), this.CardItem.BindOnHoverCallback(this._ui), this.CardItem
            .BindOnUnHoverCallback(this.uui), this.GetItem(8)
            .SetUIActive(!1), this.RefreshPurchased(!0), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnBeforeShow() {
        ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate.AddTreeVarUpdateDelegate(
            IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.iFi)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate.RemoveTreeVarUpdateDelegate(
                IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.iFi), this.RootActor.OnSequencePlayEvent
            .Unbind()
    }
    async RefreshAsync(t, e, i) {
        var s = (this.Pe = t)
            .O2s,
            r = t.VTd;
        let o = [];
        switch (r.R5n) {
            case "kTd":
                var h = r.kTd,
                    a = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(h.Q6n),
                    n = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRoleLv(r.v9n),
                    v = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(a.TrialRoleId),
                    v = {
                        Type: 2,
                        Id: h.Q6n,
                        Index: i,
                        QualityId: n.Quality,
                        TitleText: v.GetName(),
                        DescId: n.Describe,
                        UseToggle: !0,
                        IsLevelUp: !s,
                        NeedLock: !s,
                        LockState: t.Y5n,
                        PropertyId: n.PropertyId,
                        LvUpCount: s ? void 0 : n.Level,
                        Cost: s ? void 0 : t.qN_,
                        TagVisible: !1
                    };
                o = this.Lwd(h.DTd.wJs, Array.from(a.EvolveIds.values()), h.DTd.F6n, n.Level), await this
                    .CardItem.Apply(v);
                break;
            case "qTd":
                a = r.qTd, h = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(a.zys), n =
                    ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponLv(r.v9n), v = {
                        Type: 1,
                        Id: a.zys,
                        Index: i,
                        QualityId: n.Quality,
                        TitleId: h.Name,
                        DescId: n.Describe,
                        UseToggle: !0,
                        IsLevelUp: !s,
                        NeedLock: !s,
                        LockState: t.Y5n,
                        PropertyId: n.PropertyId,
                        LvUpCount: n.Level,
                        Cost: t.qN_,
                        TagVisible: !1
                    };
                o = this.Lwd(a.xTd.wJs, Array.from(h.EvolveIds.values()), a.xTd.F6n, n.Level), await this
                    .CardItem.Apply(v);
                break;
            case "UTd":
                h = SurvivorsRogueCardDataFactory_1.SurvivorsRogueCardDataFactory.CreateGeneralItem(r.v9n);
                h.Index = i, h.UseToggle = !0, h.NeedLock = !s, h.LockState = t.Y5n, h.Cost = t.qN_, h
                    .TagVisible = !s, this.bwd.length = 0, await this.CardItem.Apply(h)
        }
        s || (this.GetItem(5)
                .SetUIActive(!1), this.GYd = 0 < o.length, this.GYd && await this.Twd.RefreshByDataAsync(o)),
            this.Pwd(e), this.iFi(), this.RefreshPurchased(s)
    }
    Lwd(t, i, s, r) {
        if (this.bwd.length = 0, t <= s) return [];
        var o = [];
        for (let e = 1; e <= t; e++) {
            let t = 0;
            e <= s ? t = 1 : e <= s + r && this.bwd.push(e);
            var h = {
                Lv: e,
                IsImportant: i.includes(e),
                State: t
            };
            o.push(h)
        }
        return o.reverse()
    }
    RefreshPurchased(t) {
        this.GetItem(6)
            .SetUIActive(t), this.GetItem(7)
            .SetUIActive(t), this.GetButton(1)
            .RootUIComp.SetUIActive(!t), this.GetItem(2)
            .SetUIActive(!t && this.GYd), this.GetItem(8)
            .SetUIActive(!t && this.GYd)
    }
    Pwd(e, i = !1) {
        if (i || this.CardItem.SetSelected(e, !1), this.Pe.O2s) this.GetItem(9)
            .SetUIActive(!1);
        else {
            let t = !1;
            for (const h of this.bwd) {
                var s = e ? 2 : 0,
                    r = this.Twd.GetLayoutItemByKey(h);
                r?.RefreshState(s), r?.Data.IsImportant && (t = !0)
            }
            var o = this.bwd.at(-1);
            void 0 !== o && (o = this.Twd.GetItemByKey(o)) && this.GetItem(5)
                .SetAnchorOffsetY(o.GetAnchorOffsetY()), this.GetItem(9)
                .SetUIActive(!i && e && t), this.n6d(e)
        }
    }
    n6d(t) {
        t !== this.U0n && (this.U0n = t, this.o6d.StopPlayingSequence(!1, !0), this.GetItem(5)
            .SetUIActive(!0), this.o6d.PlayLevelSequenceByName(t ? SEQ_LIGHT : SEQ_CLOSE))
    }
    HasImportantNode() {
        for (const t of this.bwd)
            if (this.Twd.GetLayoutItemByKey(t)
                ?.Data.IsImportant) return !0;
        return !1
    }
    async KJd() {
        var t = [];
        for (const i of this.bwd) {
            var e = this.Twd.GetLayoutItemByKey(i);
            e?.Data.IsImportant && t.push(e.PlayImportantNodeAnim())
        }
        await Promise.all(t)
    }
    OnSelected(t) {
        this.Pwd(!0)
    }
    OnDeselected(t) {
        this.Pwd(!1)
    }
    GetKey(t, e) {
        return t.VTd.w5n
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return !(t.length <= 0) && "EvolveBar" === t[0] && (t = this.GetVerticalLayout(3)
            ?.GetRootComponent()) ? [t, t] : void 0
    }
}
exports.SurvivorsRogueCardShopItem = SurvivorsRogueCardShopItem;
//# sourceMappingURL=SurvivorsRogueCardShopItem.js.map
