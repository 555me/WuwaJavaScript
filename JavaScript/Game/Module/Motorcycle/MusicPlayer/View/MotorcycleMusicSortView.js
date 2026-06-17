"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleMusicSortView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    DragSortScrollView_1 = require("./DragSortScrollView");
class MotorcycleMusicSortView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xqe = void 0, this.G6e = void 0, this.mGf = () => {
            this.xqe?.IsDragging() ? this.xqe.CancelDrag() : this.CloseMe()
        }, this.fGf = () => {
            this.GetItem(0)
                ?.SetUIActive(!1)
        }, this.gGf = () => {
            this.GetItem(0)
                ?.SetUIActive(!0)
        }, this.Bqe = () => {
            return new MotorcycleMusicSortItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorMusicSortDragCancel, this.mGf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMotorMusicSortDragCancel, this.mGf)
    }
    async OnBeforeStartAsync() {
        new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0))
            .SetCloseCallBack(this.CloseMe.bind(this)), this.xqe = new DragSortScrollView_1.DragSortScrollView(
                this.GetScrollViewWithScrollbar(2), this.Bqe);
        var e = this.OpenParam;
        this.G6e = e.OnCallback, await this.xqe.RefreshByDataAsync(e.MusicList), this.xqe && (this.xqe
            .OnItemPointerDownCallback = this.fGf, this.xqe.OnItemPointerUpCallback = this.gGf)
    }
    OnBeforeShowImplementImplement() {
        UiManager_1.UiManager.AddTickView(this)
    }
    OnAfterHideImplementImplement() {
        UiManager_1.UiManager.RemoveTickView(this)
    }
    Tick(e) {
        this.xqe?.Tick(e)
    }
    AfterTick() {}
    OnBeforeDestroy() {
        this.xqe?.HasChanged() && this.G6e?.(this.xqe.GetSortedData())
    }
}
exports.MotorcycleMusicSortView = MotorcycleMusicSortView;
class MotorcycleMusicSortItem extends DragSortScrollView_1.DragSortGridAbstract {
    GetDraggableComp() {
        return this.GetDraggable(5)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIDraggableComponent]
        ]
    }
    OnStartImplement() {
        this.GetExtendToggle(1)
            ?.CanExecuteChange.Bind(() => !1)
    }
    Refresh(e, t, i) {
        var e = ConfigManager_1.ConfigManager.PhonographConfig.GetMusicById(e);
        e && (this.GetText(2)
                ?.ShowTextNew(e.Title), 0 < e.Album.length) && (e = ConfigManager_1.ConfigManager
                .PhonographConfig.GetMusicAlbumById(e.Album[0])) && this.GetText(3)
            .ShowTextNew(e.Title)
    }
}
//# sourceMappingURL=MotorcycleMusicSortView.js.map
