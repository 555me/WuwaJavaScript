"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSelectItem = exports.RoleAttrItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RoleAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AffixEntry = void 0
    }
    Refresh(t, e, i) {
        this.Update(t)
    }
    Update(t) {
        this.AffixEntry = t, this.RefreshPanel()
    }
    SetSecondColor() {
        var t = this.GetText(0);
        t.SetChangeColor(!0, t.changeColor)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    RefreshPanel() {
        var t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCharacterBuffConfig(this.AffixEntry.Id);
        t && (0 === ModelManager_1.ModelManager.RoguelikeModel?.GetDescModel() ? this.GetText(0)
            .ShowTextNew(t.AffixDescSimple) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t
                .AffixDesc, ...t.AffixDescParam))
    }
}
exports.RoleAttrItem = RoleAttrItem;
class RoleSelectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.mho = void 0, this.Rlo = void 0, this.Ulo = void 0, this.Cho = () => {}, this
            .Alo = () => {
                return new RoleAttrItem
            }
    }
    Refresh(t, e, i) {
        this.Update(t)
    }
    Update(t) {
        this.mho = t, this.RefreshPanel()
    }
    SetLevelUpItem(t) {
        this.GetItem(7)
            .SetUIActive(t)
    }
    SetSecondColorForAttrItem(t) {
        this.Ulo = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UINiagara],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIVerticalLayout],
            [13, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = [
            [5, this.Cho]
        ]
    }
    OnStart() {
        this.Rlo = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this.Alo)
    }
    RefreshPanel() {
        this.Ake(), this.Sho(), this.WTt()
    }
    Ake() {
        if (ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCharacterConfig(this.mho.ConfigId)) {
            var e = Math.min(5, this.mho.AffixEntryList.length + 1),
                i = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(e),
                e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueQualityConfigByQualityId(e),
                e = (i && (i = UE.Color.FromHex(i.DropColor), this.GetTexture(0)
                        .SetColor(i), this.GetTexture(2)
                        .SetColor(i), this.GetSprite(3)
                        .SetColor(i)), e && (i = new UE.LinearColor(UE.Color.FromHex(e.RoleNiagaraColor)), this
                        .GetUiNiagara(9)
                        .SetNiagaraVarLinearColor("Color", i)), ModelManager_1.ModelManager.RoguelikeModel
                    .GetRoguelikeRoleData(this.mho.ConfigId)),
                i = e.GetRoleConfig();
            if (i) {
                this.GetText(4)
                    .ShowTextNew(i.Name);
                let t = i.FormationRoleCard;
                i = e.GetRoleSkinId(); - 1 !== i && (e = ConfigManager_1.ConfigManager.SkinConfig
                    .GetRoleSkinConfig(i), t = e.FormationRoleCard), this.SetTextureByPath(t, this
                    .GetTexture(1))
            }
        }
    }
    Sho() {
        this.Rlo.RefreshByDataAsync(this.mho.AffixEntryList ?? [])
            .then(() => {
                if (this.Ulo) {
                    let o = void 0;
                    for (const t of this.Rlo.GetLayoutItemList()) this.Ulo?.has(t.AffixEntry.Id) && (t
                        .SetSecondColor(), t.RefreshPanel(), o = t);
                    if (void 0 !== o) {
                        const h = this.GetScrollViewWithScrollbar(13);
                        let s = 0;
                        h.OnLateUpdate.Bind(t => {
                            if (2 === ++s) {
                                let t = 0;
                                var e = o.GetRootItem()
                                    .GetHeight(),
                                    i = h.GetViewport()
                                    .GetUIItem()
                                    .GetHeight(),
                                    r = h.ContentUIItem.GetHeight();
                                t = i < e ? r - i * Math.trunc(e / i) - e % i - 10 : r - i, t = Math
                                    .max(t, 0), h.ContentUIItem.SetAnchorOffsetY(t), h.OnLateUpdate
                                    .Unbind()
                            }
                        })
                    }
                }
            })
    }
    WTt() {
        this.GetItem(8)
            .SetUIActive((this.mho.AffixEntryList?.length ?? 0) <= 0)
    }
}
exports.RoleSelectItem = RoleSelectItem;
//# sourceMappingURL=RoleSelectItem.js.map
