"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleBuyRoleGroupItem = exports.RoleBuyInfoGroupData = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RogueBattleDefine_1 = require("../RogueBattleDefine"),
    RogueBattleFetterIconItem_1 = require("./RogueBattleFetterIconItem"),
    RogueBattleTokenElement_1 = require("./RogueBattleTokenElement");
class RoleBuyInfoGroupData {
    constructor(e, t) {
        this.Data1 = e, this.Data2 = t
    }
}
exports.RoleBuyInfoGroupData = RoleBuyInfoGroupData;
class RogueBattleBuyRoleGroupItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnSelectCallback = void 0, this.IsSelectOn = void 0, this.dvu = void 0, this
            .mvu = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.dvu = new RogueBattleBuyRoleItem, await this.dvu.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.dvu.OnSelectCallback = this.OnSelectCallback, this.mvu =
            new RogueBattleBuyRoleItem, await this.mvu.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.mvu.OnSelectCallback = this.OnSelectCallback
    }
    Refresh(e, t, i) {
        var s = 2 * i,
            i = 2 * i + 1;
        this.dvu.Refresh(e.Data1, this.IsSelectOn?.(s) ?? !1, s), this.mvu.Refresh(e.Data2, this.IsSelectOn?.(
            i) ?? !1, i)
    }
    fvu(e) {
        return e % 2 == 0 ? this.dvu : this.mvu
    }
    Select(e) {
        this.fvu(e)
            .OnSelected()
    }
    Deselect(e) {
        this.fvu(e)
            .OnDeselected()
    }
    GetRoleUiItem(e) {
        return this.fvu(e)
            .GetOriginalItem()
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "FirstRole" === e[0] ? this.fvu(0)
            ?.GetGuideUiItemAndUiItemForShowEx(e) : void 0
    }
}
exports.RogueBattleBuyRoleGroupItem = RogueBattleBuyRoleGroupItem;
class RogueBattleBuyRoleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.Pe = void 0, this.gvu = -1, this.aho = void 0, this.l01 =
            void 0, this.$be = void 0, this.OnSelectCallback = void 0, this.gke = () => {
                var e = this.GetExtendToggle(0)
                    .GetToggleState();
                return !(this.Pe?.mIc.O2s && !e)
            }, this._01 = () => {
                this.OnSelectCallback?.(this.gvu, this.Pe)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this._01]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.gke), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .GetRootItem())
    }
    async OnBeforeStartAsync() {
        this.aho = new RogueBattleTokenElement_1.RogueBattleTokenElement, await this.aho
            .CreateThenShowByActorAsync(this.GetItem(14)
                .GetOwner()), this.l01 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), () =>
                new RogueBattleFetterIconItem_1.RogueBattleFetterIconItem), this.$be = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(5), () => new RogueBattleStarItem)
    }
    Refresh(e, a, t) {
        if (this.gvu = t, this.Pe = e, this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(void 0 !== e), this.GetItem(12)
            .SetUIActive(void 0 === e), e) {
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.mIc.if1);
            if (t) {
                var i = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(e.mIc.if1);
                const h = t.GetRoleConfig();
                var t = t.GetRoleSkinId(),
                    t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t),
                    s = e.mIc.O2s;
                const n = ModelManager_1.ModelManager.RogueBattleModel.MaxRoleStar,
                    l = i?.F6n ?? 0,
                    u = s ? 0 : e.mIc.F6n;
                this.GetExtendToggle(0)
                    .SetToggleState(a ? 1 : 0, !1), this.SetTextureShowUntilLoaded(t.FormationRoleCard, this
                        .GetTexture(1)), this.aho.Refresh(h.ElementId, !1, 0), this.GetItem(2)
                    .SetUIActive(0 === l && !s), this.GetItem(13)
                    .SetUIActive(0 < l && !s), this.GetItem(11)
                    .SetUIActive(s);
                var i = e.mIc.qN_,
                    t = e.mIc.kN_,
                    r = this.GetText(9),
                    o = this.GetText(10),
                    e = e.mIc.L8n,
                    o = (r.SetText(i.toString()), o.SetUIActive(i !== t), o.SetText(t.toString()),
                        ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e)),
                    t = (r.SetChangeColor(o < i, r.changeColor), this.GetItem(7)
                        .SetUIActive(!s), this.SetItemIcon(this.GetTexture(8), e), new UiAsyncTask_1
                        .UiAsyncTask("RogueBattleBuyRoleItem.Refresh", async () => {
                            var e = [],
                                t = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(
                                    h.Id);
                            if (t) {
                                var i = [];
                                for (const o of t.BondIds) {
                                    var s = {
                                        OldRoleBondInfo: ModelManager_1.ModelManager
                                            .RogueBattleModel.GetRoleBondDataById(o),
                                        NewRoleBondInfo: ModelManager_1.ModelManager
                                            .RogueBattleModel.GetRoleBondPreviewDataById(o, u),
                                        AddStar: u
                                    };
                                    i.push(s)
                                }
                                i.sort(RogueBattleDefine_1.sortRogueBattleRoleBondUpdateInfo), e.push(
                                    this.l01.RefreshByDataAsync(i))
                            }
                            var r = [];
                            for (let e = 0; e < n; e++) r.push(e < l);
                            e.push(this.$be.RefreshByDataAsync(r)), await Promise.all(e), this.Cvu(a)
                        }));
                this.RunAsyncTask(t), this.SPe?.PlayLevelSequenceByName("Start")
            }
        }
    }
    OnSelected() {
        this.Pe && (this.GetExtendToggle(0)
            .SetToggleState(1, !1), this.Syu(!0), this.Cvu(!0))
    }
    OnDeselected() {
        this.Pe && (this.GetExtendToggle(0)
            .SetToggleState(0, !1), this.Syu(!1), this.Cvu(!1))
    }
    Syu(e) {
        for (const t of this.l01.GetLayoutItemList()) t.RefreshSelectState(e)
    }
    Cvu(t) {
        if (this.Pe && !this.Pe.mIc.O2s) {
            var i = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(this.Pe.mIc.if1),
                e = ModelManager_1.ModelManager.RogueBattleModel.MaxRoleStar,
                s = this.Pe.mIc.F6n,
                i = i?.F6n ?? 0,
                r = Math.min(i + s, e);
            for (let e = i; e < r; e++) this.$be.GetLayoutItemByIndex(e)
                ?.SetPreviewAnimOn(t)
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "FirstRole" === e[0] && (e = this.GetExtendToggle(0)
            ?.GetRootComponent()) ? [e, e] : void 0
    }
}
const SEQ_LIGHT = "Light";
class RogueBattleStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.GetSprite(0)
            .SetUIActive(!0)
    }
    Refresh(e, t, i) {
        this.GetSprite(1)
            .SetUIActive(e), this.GetItem(2)
            .SetUIActive(!1)
    }
    SetPreviewAnimOn(e) {
        this.GetSprite(1)
            .SetUIActive(e), this.GetItem(2)
            .SetUIActive(e), e ? this.SPe.GetCurrentSequence() === SEQ_LIGHT ? this.SPe.ReplaySequenceByKey(
                SEQ_LIGHT) : (this.SPe.StopPlayingSequence(!1, !0), this.SPe.PlayLevelSequenceByName(
            SEQ_LIGHT)) : this.SPe?.StopSequenceByKey("Light")
    }
}
//# sourceMappingURL=RogueBattleBuyRoleItem.js.map
