"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractListItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    PhantomInteractListItemSkillTagPanel_1 = require("./PhantomInteractListItemSkillTagPanel"),
    PhantomInteractListItemSlotIndexPanel_1 = require("./PhantomInteractListItemSlotIndexPanel");
class PhantomInteractListItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.MMf = void 0, this.fGt = void 0, this.JDf = void 0, this.V1i = void 0, this
            .Hea = void 0, this.OnClickCb = void 0, this.OnHoverCb = void 0, this.OnPointerDownCb = void 0, this
            .OnPointerUpCb = void 0, this.OnToggleStateChangeCb = void 0, this.Yai = t => {
                t = 1 === t;
                this.OnToggleStateChangeCb && this.fGt && this.OnToggleStateChangeCb(this, this.fGt, t), t &&
                    this.OnClickCb && this.OnClickCb(this.fGt)
            }
    }
    get ItemIndex() {
        return this.fGt?.ItemIndex ?? -1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Yai]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [],
            e = this.GetItem(2),
            e = (this.MMf = new PhantomInteractListItemSlotIndexPanel_1.PhantomInteractListItemSlotIndexPanel,
                this.MMf.CreateByResourceIdAsync("UiItem_ItemBSortNumA", e)),
            e = (t.push(e), this.GetItem(3)),
            e = (this.JDf = new PhantomInteractListItemSkillTagPanel_1.PhantomInteractListItemSkillTagPanel,
                this.JDf.CreateByResourceIdAsync("UiItem_VisionTag", e)),
            i = this.GetExtendToggle(0);
        i?.OnHover.Add(() => {
                this.OnHoverCb && this.fGt && this.OnHoverCb(this.fGt, !0)
            }), i?.OnUnHover.Add(() => {
                this.OnHoverCb && this.fGt && this.OnHoverCb(this.fGt, !1)
            }), i?.OnPointDownCallBack.Bind(() => {
                this.OnPointerDownCb && this.fGt && this.OnPointerDownCb(this.fGt)
            }), i?.OnPointUpCallBack.Bind(() => {
                this.OnPointerUpCb && this.fGt && this.OnPointerUpCb(this.fGt)
            }), t.push(e), await Promise.all(t), this.JDf?.SetUiActive(!0), this.Hea = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    OnStart() {
        super.OnStart()
    }
    DisableToggle() {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(2, !1)
    }
    async Refresh(e, i, s = !0) {
        if (e) {
            s && this.V1i !== e.MonsterId && 0 !== e.MonsterId && this.Hea?.PlayLevelSequenceByName("Cease"),
                this.V1i = e.MonsterId, this.fGt = e;
            var h, s = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.GridViewModelMap.get(e
                .MonsterId);
            let t = 0;
            s && s.IsSpecial && (t = s.IsInArea ? 1 : 2), this.JDf?.Refresh(t), (0 === e.MonsterId ? (this
                    .GetTexture(1)
                    .SetUIActive(!1), this.GetItem(4)) : (this.GetItem(4)
                    .SetUIActive(!1), h = this.GetTexture(1), s && void 0 !== s.IconPath || Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "声骸列表刷新找不到图标数据", [
                        "MonsterId", e.MonsterId
                    ]), await this.SetTextureAsync(s.IconPath, h), this.GetTexture(1)))
                .SetUIActive(!0), this.MMf?.SetUiActive(i), i && this.MMf?.SetIndex(e.ItemIndex + 1)
        }
    }
    SetSelected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(t ? 1 : 0, !1)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
}
exports.PhantomInteractListItem = PhantomInteractListItem;
//# sourceMappingURL=PhantomInteractListItem.js.map
