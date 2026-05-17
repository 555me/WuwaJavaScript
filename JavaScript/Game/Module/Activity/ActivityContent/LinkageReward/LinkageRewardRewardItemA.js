"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LinkageRewardRewardItemA = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LinkageRewardActivityDefine_1 = require("./LinkageRewardActivityDefine");
class LinkageRewardRewardItemA extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.gOe = void 0, this.uDp = 0, this.OnClickToGet = void 0, this.hJs = () => {
            1 === this.Pe?.RewardState ? this.OnClickToGet?.(this.Pe.Id, this.GridIndex, !0) : 0 < this.uDp && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.uDp)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(7);
        i && (this.gOe = new SmallItemGrid_1.SmallItemGrid, this.gOe.Initialize(i.GetOwner()), this.gOe.BindOnCanExecuteChange(() => !1), this.gOe.BindOnExtendToggleClicked(this.hJs), await Promise.resolve())
    }
    Refresh(i, e, t) {
        this.RefreshWithNextState(i, e, t, !1)
    }
    RefreshWithNextState(i, e, t, r) {
        this.Pe = i, this.GridIndex = t;
        var s, t = this.GetSprite(4),
            a = this.GetSprite(5),
            n = this.GetSprite(6),
            o = this.GetItem(8);
        t?.SetUIActive(!1), a?.SetUIActive(!1), n?.SetUIActive(!1), o?.SetUIActive(!1), !i || (s = (s = ConfigManager_1.ConfigManager.LinkageRewardActivityConfig?.GetById(i.Id))?.KeepDropId && 0 < s.KeepDropId ? s.KeepDropId : s?.DropId ?? 0) <= 0 || (i = i.RewardState, this.k5p(r, 0 !== i), this.q5p(i), t?.SetUIActive(0 === i), a?.SetUIActive(1 === i), n?.SetUIActive(2 === i), o?.SetUIActive(1 === i), (r = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(s)[0]) && this.gOe && (this.uDp = r[0].ItemId, t = {
            Data: this.Pe,
            Type: 4,
            ItemConfigId: r[0].ItemId,
            BottomText: r[1].toString(),
            IsLockVisible: 0 === i,
            IsReceivableVisible: !1,
            IsReceivedVisible: 2 === i
        }, this.gOe.Apply(t)))
    }
    k5p(i, e) {
        this.GetSprite(1)?.SetUIActive(!1), this.GetSprite(3)?.SetUIActive(!1);
        var t = this.GetSprite(2);
        t?.SetUIActive(i), i && t && (t.useChangeColor = e, t.SetChangeColor(e, t.changeColor))
    }
    q5p(e) {
        const t = this.GetSprite(0);
        if (t) {
            let i = LinkageRewardActivityDefine_1.linkageRewardKeepItemBgSpriteIds.Lock;
            1 === e ? i = LinkageRewardActivityDefine_1.linkageRewardKeepItemBgSpriteIds.Select : 2 === e && (i = LinkageRewardActivityDefine_1.linkageRewardKeepItemBgSpriteIds.Finish);
            e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(i);
            e && (t.SetUIActive(!1), this.SetSpriteByPath(e, t, !1, void 0, () => {
                t.SetUIActive(!0)
            }))
        }
    }
}
exports.LinkageRewardRewardItemA = LinkageRewardRewardItemA;
//# sourceMappingURL=LinkageRewardRewardItemA.js.map