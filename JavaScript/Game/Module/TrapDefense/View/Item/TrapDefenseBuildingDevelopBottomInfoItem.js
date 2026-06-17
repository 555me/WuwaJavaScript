"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopBottomInfoItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    TrapDefenseBuildingDevelopBottomDragItem_1 = require("./TrapDefenseBuildingDevelopBottomDragItem");
class TrapDefenseBuildingDevelopBottomInfoItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.DragItem = void 0, this.SlotData = void 0, this.SPe = void 0, this.OnClickCb =
            void 0, this.CanExecuteChangeCb = void 0, this.Fgd = !1, this.DragLogic = void 0, this.Lke = () => !
            1, this.OnClickedItem = () => {
                this.OnClickCb && this.OnClickCb(this.SlotData)
            }, this.OnItemOverlay = () => {
                this.SPe.StopPlayingSequence(!1, !0), this.SPe.PlayLevelSequenceByName("HighLight"), this
                    .Fgd = !0
            }, this.OnItemUnOverlay = () => {
                this.Fgd = !1, this.SPe.StopPlayingSequence(!1, !0), this.SPe.PlayLevelSequenceByName("Normal")
            }, this.OnScrollToScrollViewEvent = () => {
                this.GetItem(1)
                    ?.SetUIActive(!0), this.GetSprite(2)
                    .SetUIActive(!1)
            }, this.OnRemoveFromScrollViewEvent = () => {
                this.GetItem(1)
                    ?.SetUIActive(!1), this.GetSprite(2)
                    .SetUIActive(!0)
            }, this.OnDragBegin = () => {
                this.GetSprite(2)
                    .SetUIActive(!0), this.GetItem(4)
                    .SetUIActive(!1), this.DragItem.OnStartDrag()
            }, this.OnDragEnd = () => {
                var t = this.SlotData.GetSlotData();
                this.DragItem.OnEndDrag(), this.GetSprite(2)
                    .SetUIActive(void 0 === t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.DragItem = new TrapDefenseBuildingDevelopBottomDragItem_1.TrapDefenseBuildingDevelopBottomDragItem,
            await this.DragItem.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetExtendToggle(0)
            .RootUIComp), this.BindEvent()
    }
    OnBeforeDestroy() {
        this.UnbindEvent()
    }
    BindEvent() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.Lke)
    }
    UnbindEvent() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Unbind()
    }
    Refresh(t) {
        var i = (this.SlotData = t)
            .GetSlotData(),
            t = (this.DragItem.Refresh(i), this.DragItem.SetUiActive(!0), this.GetSprite(2)
                .SetUIActive(void 0 === i), void 0 !== t.GetSlotData() && t.GetSlotData()
                .GetLockInBattle());
        this.GetItem(4)
            ?.SetUIActive(t), this.GetItem(1)
            ?.SetUIActive(!1), this.DragLogic?.Refresh(i)
    }
    SetSelected(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(t)
    }
    GetDragComp() {
        return this.DragItem.GetDraggableComp()
    }
    ResetPosition() {
        this.GetItem(1)
            ?.SetUIActive(!1);
        var t = this.SlotData?.GetSlotData(),
            t = void 0 !== t && t.GetLockInBattle();
        this.GetItem(4)
            .SetUIActive(t), this.GetSprite(2)
            .SetUIActive(void 0 === this.SlotData.GetSlotData()), this.DragItem.OnEndDrag(), this.Fgd && (this
                .Fgd = !1, this.SPe.StopPlayingSequence(!1, !0), this.SPe.PlaySequencePurely("Normal"))
    }
    SetDragLogic(t) {
        this.DragLogic = t, this.DragLogic.Refresh(this.SlotData?.GetSlotData())
    }
}
exports.TrapDefenseBuildingDevelopBottomInfoItem = TrapDefenseBuildingDevelopBottomInfoItem;
//# sourceMappingURL=TrapDefenseBuildingDevelopBottomInfoItem.js.map
