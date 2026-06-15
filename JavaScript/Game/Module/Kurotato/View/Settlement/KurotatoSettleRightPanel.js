"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoSettleRightPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract"),
    MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView"),
    KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid"),
    KurotatoSettleTipInfoItem_1 = require("./KurotatoSettleTipInfoItem");
class KurotatoSettleRightPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$It = !1, this.ouf = !1, this.T_p = 1, this.R_p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem, this.L_p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem, this.b_p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem, this.w_p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem, this.Mcg = void 0, this.Scg = []
    }
    GetCurrentPageState() {
        return this.T_p
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIArtText],
            [14, UE.UIMultiTemplateScrollViewComponent],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.h6m(), this.P_p(), await Promise.all([this.A_p(), this.U_p(), this.D_p(), this.x_p()])
    }
    h6m() {
        this.T_p = this.OpenParam;
        var t = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData();
        t && (this.$It = t.IsPass, t = ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId(), t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(t)?.Difficulty, this.ouf = 3 === t)
    }
    async A_p() {
        await this.R_p.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())
    }
    async U_p() {
        await this.L_p.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())
    }
    async D_p() {
        await this.b_p.CreateThenShowByActorAsync(this.GetItem(11).GetOwner())
    }
    async x_p() {
        await this.w_p.CreateThenShowByActorAsync(this.GetItem(12).GetOwner())
    }
    P_p() {
        this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(14)), this.kDt()
    }
    Ecg() {
        this.Scg.length = 0, 1 === this.T_p ? (this.Scg.push(...this.k_p()), this.Scg.push(...this.q_p())) : (this.Scg.push(...this.B_p()), this.Scg.push(...this.lZp()), this.Scg.push(...this._Zp()))
    }
    B_p() {
        var t = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.UnlockRoles ?? [];
        if (0 === t.length) return [];
        const i = [];
        var e = new GridTitleItemData;
        return e.Data = {
            Title: "Kurotato_FinishprefabTilte_Unlock",
            Num: ""
        }, i.push(e), t.forEach(t => {
            var e = new RoleItemData;
            e.Data = t, e.OnClickCb = (t, e) => {
                this.m3f(t.Data)
            }, i.push(e)
        }), i
    }
    m3f(t) {
        UiManager_1.UiManager.OpenView("KurotatoPopupUnlockRoleView", t)
    }
    lZp() {
        const r = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.UnlockWeapons ?? [];
        if (0 === r.length) return [];
        const i = [];
        var t = new GridTitleItemData;
        return t.Data = {
            Title: "Kurotato_FinishprefabTilte_weapon",
            Num: r.length.toString()
        }, i.push(t), r.forEach((t, a) => {
            var e = new GridItemData;
            e.Data = {
                Type: 0,
                Id: t,
                IncId: 0,
                Count: 1
            }, e.OnClickCb = (t, e) => {
                var i = r.map(t => ({
                    CardType: 0,
                    SelectId: t,
                    IsConfigId: !0
                }));
                this.VOp(i, a)
            }, i.push(e)
        }), i
    }
    _Zp() {
        const r = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData()?.UnlockItems ?? [];
        if (0 === r.length) return [];
        const i = [];
        var t = new GridTitleItemData;
        return t.Data = {
            Title: "Kurotato_FinishprefabTilte_Getitem",
            Num: r.length.toString()
        }, i.push(t), r.forEach((t, a) => {
            var e = new GridItemData;
            e.Data = {
                Type: 1,
                Id: t,
                IncId: 0,
                Count: 1
            }, e.OnClickCb = (t, e) => {
                var i = r.map(t => ({
                    CardType: 1,
                    SelectId: t,
                    IsConfigId: !0
                }));
                this.HOp(i, a)
            }, i.push(e)
        }), i
    }
    k_p() {
        var t = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData();
        const i = [],
            r = t?.WeaponPanelData ?? [];
        var e = ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig()?.WeaponCount ?? r.length,
            t = new GridTitleItemData;
        t.Data = {
            Title: "Kurotato_FinishprefabTilte_weapon",
            Num: r.length + "/" + e
        }, i.push(t), r.forEach((t, a) => {
            var e = new GridItemData;
            e.Data = {
                Type: 0,
                Id: t.WeaponId,
                IncId: t.IncId,
                Count: 1
            }, e.OnClickCb = (t, e) => {
                var i = r.map(t => ({
                    CardType: 0,
                    SelectId: t.IncId
                }));
                this.VOp(i, a)
            }, i.push(e)
        });
        for (let t = r.length; t < e; t++) {
            var a = new GridItemData;
            a.Data = {
                Type: -1,
                Id: 0,
                IncId: 0,
                Count: 0
            }, i.push(a)
        }
        return i
    }
    VOp(t, e) {
        e = {
            Index: e,
            CardData: t
        };
        UiManager_1.UiManager.OpenView("KurotatoPopupWeaponDetailView", e)
    }
    q_p() {
        const e = ConfigManager_1.ConfigManager.KurotatoConfig;
        var t, i = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData();
        const r = [],
            s = (i?.ItemPanelData ?? []).filter(t => 2 === e.GetItemConfigByItemId(t.ItemId)?.Type);
        return 0 === s.length ? [] : (i = new GridTitleItemData, t = s.reduce((t, e) => t + e.Count, 0), i.Data = {
            Title: "Kurotato_FinishprefabTilte_item",
            Num: t.toString()
        }, r.push(i), s.forEach((t, a) => {
            var e = new GridItemData;
            e.Data = {
                Type: 1,
                Id: t.ItemId,
                IncId: 0,
                Count: t.Count
            }, e.OnClickCb = (t, e) => {
                var i = s.map(t => ({
                    CardType: 1,
                    SelectId: t.ItemId,
                    IsConfigId: !0
                }));
                this.HOp(i, a)
            }, r.push(e)
        }), r)
    }
    HOp(t, e) {
        e = {
            Index: e,
            CardData: t
        };
        UiManager_1.UiManager.OpenView("KurotatoPopupWeaponDetailView", e)
    }
    OnStart() {
        this.ouf ? this.RefreshEndlessMode() : this.RefreshNormalMode()
    }
    SetPageState(t) {
        this.T_p = t, this.kDt()
    }
    RefreshNormalMode() {
        this.G_p();
        var t = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData();
        this.R_p.Refresh("Survivor_Wave", (t?.PassWaveCount ?? 0).toString()), this.L_p.Refresh("Kurotato_Settle_TotalKills", (t?.CumulativeKills ?? 0).toString()), this.kDt()
    }
    RefreshEndlessMode() {
        this.G_p();
        var t = ModelManager_1.ModelManager.KurotatoModel.GetSettlementData(),
            e = (this.b_p.Refresh("Survivor_Wave", (t?.PassWaveCount ?? 0).toString()), this.w_p.Refresh("Kurotato_Settle_TotalKills", (t?.CumulativeKills ?? 0).toString()), this.GetArtText(13).SetText((t?.PassWaveCount ?? 0).toString()), t?.PassWaveCount ?? 0);
        for (const i of ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveLevelConfigList())
            if (i.WaveRange[0] <= e && e <= i.WaveRange[1]) {
                this.SetTextureByPath(i.Icon, this.GetTexture(3));
                break
            } this.kDt()
    }
    G_p() {
        var t = ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId(),
            t = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(t),
            e = t?.Difficulty ?? 0;
        this.GetText(5).ShowTextNew(t?.Name ?? ""), this.GetTexture(4).SetColor(UE.Color.FromHex(KurotatoSettleRightPanel.M$p[e] ?? "#6a6a6a")), this.GetItem(0).SetUIActive(this.$It || this.ouf), this.GetItem(1).SetUIActive(!this.$It && !this.ouf), this.GetTexture(2).SetUIActive(!this.ouf), this.GetTexture(3).SetUIActive(this.ouf), this.GetItem(6).SetUIActive(!this.ouf), this.GetItem(10).SetUIActive(this.ouf)
    }
    kDt() {
        this.Ecg();
        var t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        t.ScrollToGridIndex = 0, this.Mcg.RefreshByData(t)
    }
}(exports.KurotatoSettleRightPanel = KurotatoSettleRightPanel).M$p = {
    [0]: "#6a6a6a",
    1: "#6639d1",
    2: "#4153db",
    3: "#b12846"
};
class GridTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(t) {
        this.GetText(0).ShowTextNew(t.Title), this.GetText(1).SetText(t.Num)
    }
}
class GridTitleItemData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new GridTitleItem
    }
}
class GridItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.Q$l = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid, this.OnClickCb = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.Q$l.CreateThenShowByActor(this.GetItem(1).GetOwner())
    }
    Refresh(t) {
        -1 === (this.Data = t).Type ? (this.GetSprite(0).SetUIActive(!0), this.GetItem(1).SetUIActive(!1)) : (this.GetSprite(0).SetUIActive(!1), this.GetItem(1).SetUIActive(!0), this.Q$l.Refresh(t), this.Q$l.BindCallback((t, e, i) => {
            this.Q$l.SetSelected(!1), this.OnClickCb?.(t, e, i)
        }))
    }
}
class GridItemData {
    constructor() {
        this.Data = void 0, this.OnClickCb = void 0
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        const a = new GridItem;
        return a.OnClickCb = (t, e, i) => {
            this.OnClickCb(a, 1 === e)
        }, a
    }
}
class RoleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = 0, this.OnClickCb = void 0, this.YP = () => {
            this.OnClickCb?.(this.Data)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    OnStart() {}
    Refresh(t) {
        this.Data = t;
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(t),
            t = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(t),
            t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t.GetRoleSkinId());
        this.SetTextureByPath(t.FormationRoleCard, this.GetTexture(1)), this.GetText(2).ShowTextNew(e.Name)
    }
}
class RoleItemData {
    constructor() {
        this.Data = 0, this.OnClickCb = void 0
    }
    GetTemplateIndex() {
        return 2
    }
    CreateProxy() {
        const e = new RoleItem;
        return e.OnClickCb = t => {
            this.OnClickCb(e, !0)
        }, e
    }
}
//# sourceMappingURL=KurotatoSettleRightPanel.js.map