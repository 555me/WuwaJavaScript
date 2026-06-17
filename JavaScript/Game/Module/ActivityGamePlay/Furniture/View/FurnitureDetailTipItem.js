"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureDetailTipItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FurnitureDetailTipItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.FurnitureId = 0, this.SPe = void 0, this.TipViewCloseDelegate = void 0, this
            .i9i = () => {
                var e, i = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(this.FurnitureId);
                i && (1 === (e = i.SourceType) ? ControllerHolder_1.ControllerHolder.FurnitureController
                    .OpenFurnitureShopViewAsync(i.GetWayId) : 2 === e && (UiManager_1.UiManager.IsViewOpen(
                            "Spring26QuestView") ? this.TipViewCloseDelegate?.() : ControllerHolder_1
                        .ControllerHolder.FurnitureController.TryJumpToFurnitureGift(i)))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UISprite],
            [11, UE.UIText],
            [12, UE.UISprite],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.i9i]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    async PlayCloseSequence() {
        var e = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync("Close", e)
    }
    Refresh(e) {
        e && this.RefreshByFurnitureId(e.ConfigId, !1)
    }
    RefreshByFurnitureId(a, n) {
        this.FurnitureId = a;
        var o = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfig(a);
        if (o) {
            this.SetTextureByPath(o.Icon, this.GetTexture(2));
            var a = o.TagId,
                a = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureTagConfig(a),
                a = (a && this.SetSpriteByPath(a.OccupiedIcon, this.GetSprite(3), !1), this.GetText(4)
                    .SetText(o.Atmosphere.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), o
                        .Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), o.AttributesDescription),
                    ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureQualityConfig(o.QualityId)),
                a = (a && (this.GetSprite(0)
                    .SetColor(UE.Color.FromHex(a.TipBgColor)), this.GetSprite(1)
                    .SetColor(UE.Color.FromHex(a.TipLineColor))), o.SourceType),
                u = ModelManager_1.ModelManager.FurnitureModel.GetIsFurnitureUnlockById(o.Id);
            if (this.GetButton(7)
                .RootUIComp.SetUIActive(!u), this.GetItem(13)
                .SetUIActive(!u), this.GetItem(14)
                .SetUIActive(u && n), this.GetTexture(2)
                .SetAlpha(u ? 1 : .5), !u) {
                this.GetItem(8)
                    .SetUIActive(2 === a);
                n = this.GetSprite(10);
                let e = "",
                    i = void 0,
                    t = "",
                    r = !1,
                    s = !1;
                switch (a) {
                    case 2:
                        e = "DIY_Furniture_Obtain_PresentState", this.SetTextureByPath(o.RoleIconPath, this
                            .GetTexture(9)), s = !0;
                        break;
                    case 1:
                        e = "DIY_Furniture_Obtain_ShopState", r = !0, t = "SP_FuncIconShop", s = !0;
                        break;
                    case 3:
                        e = "DIY_Dic_AtmoLockedState", r = !0, t = "SP_FurnitureInfoIconEmpty", i = [o.GetWayId
                            .toString()
                        ]
                }
                n.SetUIActive(r), this.GetButton(7)
                    ?.RootUIComp.SetRaycastTarget(s), this.GetSprite(12)
                    ?.SetUIActive(s), r && (u = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                        t), this.SetSpriteByPath(u, n, !1)), i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(11), e, ...i) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), e)
            }
        }
    }
}
exports.FurnitureDetailTipItem = FurnitureDetailTipItem;
//# sourceMappingURL=FurnitureDetailTipItem.js.map
