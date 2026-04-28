"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkinOrnamentItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    RoleOrnamentGridItem_1 = require("./RoleOrnamentGridItem");
class RoleSkinOrnamentItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.qGe = void 0, this.ZBC = void 0, this.I2C = void 0, this.h2C = void 0, this.l2C = void 0, this.IXf = () => {
            var e = new RoleOrnamentGridItem_1.RoleOrnamentGridItem;
            return e.BindOnExtendToggleStateChanged(this.T2C), e.BindOnCanExecuteChange(this.R2C), e
        }, this.T2C = e => {
            e = e.Data;
            this.I2C?.(this.Pe.GetItemId(), e.OrnamentId)
        }, this.R2C = e => {
            return this.h2C?.() !== e.SkinId || this.l2C?.() !== e.OrnamentId
        }, this.arp = e => {
            e = this.ZBC.GetLayoutItemByKey(e);
            e && e.RefreshRedDotVisible()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIMultiTemplateLayout],
            [7, UE.UIItem],
            [8, UE.UISprite]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OrnamentRedDotRefresh, this.arp), this.ZBC = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(6), this.IXf, this.GetItem(7).GetOwner())
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OrnamentRedDotRefresh, this.arp)
    }
    Refresh(e, t, i) {
        this.Pe = e, this.L2C(), this.RefreshView(), this.RefreshLayout()
    }
    L2C() {
        var e = this.Pe.GetItemId(),
            t = [];
        for (const i of ModelManager_1.ModelManager.RoleOrnamentModel.GetSkinAllOrnaments(e, !0)) t.push({
            SkinId: e,
            OrnamentId: i
        });
        this.qGe = t
    }
    RefreshView() {
        var e = this.Pe,
            t = !e.IsLocked(),
            i = e.IsWear(),
            s = (this.GetItem(0).SetUIActive(t), this.GetSprite(1).SetUIActive(i), this.GetItem(2).SetUIActive(!t), this.SetRoleIcon(e.GetRoleSkinConfig().RoleHeadIconCircle, this.GetTexture(3), e.GetRoleId()), this.GetTexture(4).SetUIActive(!i), this.GetText(5)),
            e = (s.ShowTextNew(e.GetTitleName()), s.SetChangeColor(i, s.changeColor), t ? 1 : .4),
            t = (s.SetAlpha(e), i ? "SP_IconAccessoriesSkinTitleBgHightLight" : "SP_IconAccessoriesSkinTitleBgNor");
        this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), this.GetSprite(8), !1)
    }
    RefreshLayout() {
        this.ZBC.RefreshByData(this.qGe, () => {
            this.RefreshGridSelected()
        })
    }
    RefreshGridSelected() {
        if (this.h2C?.() !== this.Pe.GetItemId()) this.ZBC.DeselectCurrentGridProxy();
        else {
            const t = this.l2C?.();
            var e = this.qGe.findIndex(e => e.OrnamentId === t);
            this.ZBC.SelectGridProxy(e, !0)
        }
    }
    RefreshOrnamentItems() {
        this.ZBC.RefreshWithoutDataSync()
    }
    SetClickOrnamentCallback(e) {
        this.I2C = e
    }
    SetGetPreviewSkinIdFunc(e) {
        this.h2C = e
    }
    SetGetPreviewOrnamentIdFunc(e) {
        this.l2C = e
    }
}
exports.RoleSkinOrnamentItem = RoleSkinOrnamentItem;
//# sourceMappingURL=RoleSkinOrnamentItem.js.map