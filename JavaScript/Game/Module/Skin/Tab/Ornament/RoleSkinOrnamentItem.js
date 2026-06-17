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
        super(...arguments), this.Pe = void 0, this.qGe = void 0, this.MFC = void 0, this.KFC = void 0, this
            .AFC = void 0, this.DFC = void 0, this.IXf = () => {
                var e = new RoleOrnamentGridItem_1.RoleOrnamentGridItem;
                return e.BindOnExtendToggleStateChanged(this.QFC), e.BindOnCanExecuteChange(this.XFC), e
            }, this.QFC = e => {
                e = e.Data;
                this.KFC?.(this.Pe.GetItemId(), e.OrnamentId)
            }, this.XFC = e => {
                return this.AFC?.() !== e.SkinId || this.DFC?.() !== e.OrnamentId
            }, this.Ecp = e => {
                e = this.MFC.GetLayoutItemByKey(e);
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OrnamentRedDotRefresh, this.Ecp), this.MFC =
            new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(6), this.IXf, this.GetItem(7)
                .GetOwner())
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OrnamentRedDotRefresh, this.Ecp)
    }
    Refresh(e, t, i) {
        this.Pe = e, this.YFC(), this.RefreshView(), this.RefreshLayout()
    }
    YFC() {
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
            s = (this.GetItem(0)
                .SetUIActive(t), this.GetSprite(1)
                .SetUIActive(i), this.GetItem(2)
                .SetUIActive(!t), this.SetRoleIcon(e.GetRoleSkinConfig()
                    .RoleHeadIconCircle, this.GetTexture(3), e.GetRoleId()), this.GetTexture(4)
                .SetUIActive(!i), this.GetText(5)),
            e = (s.ShowTextNew(e.GetTitleName()), s.SetChangeColor(i, s.changeColor), t ? 1 : .4),
            t = (s.SetAlpha(e), i ? "SP_IconAccessoriesSkinTitleBgHightLight" :
                "SP_IconAccessoriesSkinTitleBgNor");
        this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), this.GetSprite(
            8), !1)
    }
    RefreshLayout() {
        this.MFC.RefreshByData(this.qGe, () => {
            this.RefreshGridSelected()
        })
    }
    RefreshGridSelected() {
        if (this.AFC?.() !== this.Pe.GetItemId()) this.MFC.DeselectCurrentGridProxy();
        else {
            const t = this.DFC?.();
            var e = this.qGe.findIndex(e => e.OrnamentId === t);
            this.MFC.SelectGridProxy(e, !0)
        }
    }
    RefreshOrnamentItems() {
        this.MFC.RefreshWithoutDataSync()
    }
    SetClickOrnamentCallback(e) {
        this.KFC = e
    }
    SetGetPreviewSkinIdFunc(e) {
        this.AFC = e
    }
    SetGetPreviewOrnamentIdFunc(e) {
        this.DFC = e
    }
}
exports.RoleSkinOrnamentItem = RoleSkinOrnamentItem;
//# sourceMappingURL=RoleSkinOrnamentItem.js.map
