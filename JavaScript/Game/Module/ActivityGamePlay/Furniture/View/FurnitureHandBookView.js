"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureHandBookView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    CommonDropDown_1 = require("../../../Common/DropDown/CommonDropDown"),
    OneTextDropDownItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextDropDownItem"),
    OneTextTitleItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextTitleItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    FurnitureDetailTipItem_1 = require("./FurnitureDetailTipItem"),
    FurnitureHandBookItem_1 = require("./FurnitureHandBookItem");
class FurnitureHandBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CurSelectedFurnitureData = void 0, this.kcg = [], this.CurShowDataList = [],
            this.nBg = void 0, this.S9t = [], this.zJa = void 0, this.p1g = void 0, this.qcg = void 0, this
            .Ept = void 0, this._5e = () => {
                this.CloseMe()
            }, this.y1g = (t, e) => {
                this.nBg = this.S9t[t], this.Ocg(), this.RefreshGrid(), this.SelectProxy()
            }, this.Qld = () => {
                var t = new FurnitureHandBookItem_1.FurnitureHandBookItem;
                return t.BindOnExtendToggleStateChanged(t => {
                    var e = t.State,
                        t = t.Data;
                    this.Gcg(e, t)
                }), t.BindOnCanExecuteChange(this.Fcg), t
            }, this.Gcg = (t, e) => {
                1 === t && this.SelectFurniture(e)
            }, this.Fcg = (t, e, i) => {
                t = t.FurnitureConfig.Id;
                return !(1 === i && this.CurSelectedFurnitureData?.FurnitureConfig.Id === t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.zJa = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(6)), this.zJa.SetCloseCallBack(this
            ._5e), this.zJa.SetHelpBtnActive(!1), this.S9t = ConfigManager_1.ConfigManager.FurnitureConfig
            .GetFurnitureFilterConfigList(), this.p1g = new CommonDropDown_1.CommonDropDown(this.GetItem(4),
                t => new OneTextDropDownItem_1.OneTextDropDownItem(t), t => new OneTextTitleItem_1
                .OneTextTitleItem(t)), this.p1g.SetOnSelectCall(this.y1g), this.p1g.SetShowType(0), this.qcg =
            new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(2)
                .GetOwner(), this.Qld), this.Ept = new FurnitureDetailTipItem_1.FurnitureDetailTipItem,
            await Promise.all([this.p1g.Init(), this.Ept.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())]), this.p1g.InitScroll(this.S9t, t => {
                return new LguiUtil_1.TableTextArgNew(t.Name ?? "")
            }, 0)
    }
    async OnBeforeShowAsyncImplementImplement() {
        const e = this.CurSelectedFurnitureData?.FurnitureConfig.Id ?? 0;
        this.UpdateAllDataList(), this.Ocg(), await this.qcg.RefreshByDataAsync(this.CurShowDataList);
        let t = 0;
        0 < e && -1 === (t = this.CurShowDataList.findIndex(t => t.FurnitureConfig.Id === e)) && (t = 0), this
            .qcg?.ScrollToGridIndex(t), this.SelectFurniture(this.CurShowDataList[t]), this.RefreshNumText()
    }
    OnBeforeHide() {
        ControllerHolder_1.ControllerHolder.FurnitureController.SetAllFurnitureHandBookItemRedDotAsRead()
    }
    UpdateAllDataList() {
        var t = ModelManager_1.ModelManager.FurnitureModel.cVn,
            t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureConfigListByHandleId(t);
        this.kcg.length = 0;
        for (const i of t) {
            var e = !ModelManager_1.ModelManager.FurnitureModel.GetIsFurnitureUnlockById(i.Id),
                e = {
                    FurnitureConfig: i,
                    IsLock: e,
                    RedDotVisible: ModelManager_1.ModelManager.FurnitureModel.CheckFurnitureHandBookItemRedDot(i
                        .Id)
                };
            this.kcg.push(e)
        }
    }
    Ocg() {
        const e = this.nBg?.TagList;
        e ? this.CurShowDataList = this.kcg.filter(t => e.includes(t.FurnitureConfig.TagId)) : this
            .CurShowDataList = this.kcg, this.aSg()
    }
    aSg() {
        this.CurShowDataList.sort((t, e) => t.IsLock !== e.IsLock ? t.IsLock ? 1 : -1 : t.FurnitureConfig
            .QualityId !== e.FurnitureConfig.QualityId ? e.FurnitureConfig.QualityId - t.FurnitureConfig
            .QualityId : t.FurnitureConfig.Id !== e.FurnitureConfig.Id ? t.FurnitureConfig.Id - e
            .FurnitureConfig.Id : 0)
    }
    RefreshGrid() {
        this.qcg.RefreshByData(this.CurShowDataList)
    }
    RefreshDetail() {
        this.CurSelectedFurnitureData && this.Ept.RefreshByFurnitureId(this.CurSelectedFurnitureData
            .FurnitureConfig.Id, !0)
    }
    RefreshNumText() {
        let t = 0;
        var e = this.kcg.length;
        for (const i of this.kcg) i.IsLock || t++;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "DIY_FurnitureDic_Process", t, e)
    }
    SelectFurniture(t) {
        this.CurSelectedFurnitureData = t, this.SelectProxy(), this.RefreshDetail()
    }
    SelectProxy() {
        const e = this.CurSelectedFurnitureData?.FurnitureConfig.Id;
        var t;
        e && -1 !== (t = this.CurShowDataList.findIndex(t => t.FurnitureConfig.Id === e)) && this.qcg
            ?.SelectGridProxy(t)
    }
}
exports.FurnitureHandBookView = FurnitureHandBookView;
//# sourceMappingURL=FurnitureHandBookView.js.map
