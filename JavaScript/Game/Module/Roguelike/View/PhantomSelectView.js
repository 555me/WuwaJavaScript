"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomSelectView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RoguelikeDefine_1 = require("../Define/RoguelikeDefine"),
    RogueSelectResult_1 = require("../Define/RogueSelectResult"),
    RoguelikeController_1 = require("../RoguelikeController"),
    ElementPanel_1 = require("./ElementPanel"),
    RoguelikePhantomLockItem_1 = require("./PhantomSelect/RoguelikePhantomLockItem"),
    RoguelikePhantomSelectDragItem_1 = require("./PhantomSelect/RoguelikePhantomSelectDragItem"),
    PhantomSelectItem_1 = require("./PhantomSelectItem"),
    RogueSelectBaseView_1 = require("./RogueSelectBaseView"),
    TopPanel_1 = require("./TopPanel");
class PhantomSelectView extends RogueSelectBaseView_1.RogueSelectBaseView {
    constructor() {
        super(...arguments), this.RoguelikeChooseData = void 0, this.TopPanel = void 0, this.ElementPanel =
            void 0, this.ButtonItem = void 0, this.Xao = void 0, this.yho = void 0, this.fuo = void 0, this
            .IsShowChooseTips = !1, this.KqC = -1, this.Ko1 = () => {
                this.yho.DeselectCurrentGridProxy(), this.HRu - 1 < 0 ? this.HRu = this.RoguelikeChooseData
                    .RogueGainEntryList.length - 1 : this.HRu--, this.yho.SelectGridProxy(this.HRu), this.F7i(!
                        0), this.RefreshBtnEnableClick()
            }, this.Xo1 = () => {
                this.yho.DeselectCurrentGridProxy(), this.HRu + 1 >= this.RoguelikeChooseData.RogueGainEntryList
                    .length ? this.HRu = 0 : this.HRu++, this.yho.SelectGridProxy(this.HRu), this.F7i(!0), this
                    .RefreshBtnEnableClick()
            }, this.ConfirmBtn = () => {
                var e;
                this.HRu < 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 8, "当前没有选中的声骸") : (e =
                    this.RoguelikeChooseData.RogueGainEntryList[this.HRu], ModelManager_1.ModelManager
                    .RoguelikeModel.CurrentRogueGainEntry = e, RoguelikeController_1.RoguelikeController
                    .RogueChooseDataResultRequest(1))
            }, this.RefreshBtnEnableClick = () => {
                var e = this.RoguelikeChooseData.RogueGainEntryList[this.HRu];
                e.IsValid ? (this.ButtonItem.SetUiActive(!0), this.fuo.SetUiActive(!1)) : (e = ConfigManager_1
                    .ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(e.ConfigId), this.ButtonItem
                    .SetUiActive(!1), this.fuo.SetTextByTextId(e.UnlockTips), this.fuo.SetUiActive(!0))
            }, this.I2C = e => !1, this.QqC = () => {
                var e = new RoguelikePhantomSelectDragItem_1.RoguelikePhantomSelectDragItem;
                return e.OnSelectCallback = this.Wvt, e
            }, this.Wvt = (e, t) => {
                t && (this.yho.DeselectCurrentGridProxy(), this.HRu = e.Index, this.yho.SelectGridProxy(this
                    .HRu), this.F7i(!0), this.RefreshBtnEnableClick())
            }, this.RoguelikeChooseDataResult = (e, t, i, s) => {
                i && s === this.RoguelikeChooseData?.Index && (this.IsShowChooseTips ? (i = this
                        .RoguelikeChooseData.RogueGainEntryList[this.HRu], UiManager_1.UiManager
                        .CloseAndOpenView(this.Info.Name, "RoguePhantomSelectResultView",
                            new RogueSelectResult_1.RogueSelectResult(e, t, i))) : UiManager_1.UiManager
                    .CloseView(this.Info.Name))
            }, this.OnDescModelChange = () => {
                this.bl()
            }
    }
    set HRu(e) {
        this.KqC = e;
        e = this.RoguelikeChooseData.RogueGainEntryList[e].ConfigId;
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RoguelikeSelectPhantomId, e)
    }
    get HRu() {
        return this.KqC
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.Ko1],
            [5, this.Xo1]
        ]
    }
    async OnBeforeStartAsync() {
        ModelManager_1.ModelManager.RoguelikeModel.CurrentRogueGainEntry = void 0, this.RoguelikeChooseData =
            this.OpenParam, this.ElementPanel = new ElementPanel_1.ElementPanel, await this.ElementPanel
            .CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.TopPanel = new TopPanel_1.TopPanel, await this.TopPanel
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.TopPanel.CloseCallback = this.CloseMySelf, this.fuo =
            new RoguelikePhantomLockItem_1.RoguelikePhantomLockItem, await this.fuo.CreateByActorAsync(this
                .GetItem(6)
                .GetOwner()), this.Xao = new PhantomSelectItem_1.PhantomSelectItem(!1), await this.Xao
            .CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner()), this.Xao.CanToggleStateChange = this.I2C, this.yho = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(1), this.QqC);
        var t = [];
        for (let e = 0; e < this.RoguelikeChooseData.RogueGainEntryList.length; e++) {
            var i = this.RoguelikeChooseData.RogueGainEntryList[e],
                i = {
                    PhantomId: i.ConfigId,
                    Index: e,
                    IsLock: !i.IsValid
                };
            t.push(i)
        }
        await this.yho.RefreshByDataAsync(t), this.ButtonItem = new ButtonItem_1.ButtonItem(this.GetButton(2)
            .GetRootComponent()), this.ButtonItem.SetFunction(this.ConfirmBtn), this.ButtonItem.SetShowText(
            RoguelikeDefine_1.ROGUELIKEVIEW_13_TEXT)
    }
    OnStart() {
        this.KqC = this.XqC() ?? 0, this.yho.SelectGridProxy(this.HRu, !0)
    }
    XqC() {
        const t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RoguelikeSelectPhantomId);
        if (t) {
            var e = this.RoguelikeChooseData.RogueGainEntryList.findIndex(e => e.ConfigId === t);
            if (0 <= e) return e
        }
    }
    OnBeforeShow() {
        this.bl()
    }
    OnBeforeDestroy() {
        this.TopPanel.Destroy(), this.ElementPanel.Destroy(), this.RecycleUiPoolActor()
    }
    bl() {
        this.RefreshTopPanel(), this.F7i(), this.RefreshElementPanel(), this.RefreshBtnEnableClick()
    }
    RefreshTopPanel() {
        this.TopPanel.RefreshTitle(RoguelikeDefine_1.ROGUELIKEVIEW_5_TEXT), this.TopPanel.RefreshSelectTipsText(
            RoguelikeDefine_1.ROGUELIKEVIEW_6_TEXT), this.TopPanel.RefreshTabBtn()
    }
    F7i(e = !1) {
        var t = this.RoguelikeChooseData.RogueGainEntryList[this.HRu],
            i = {
                RogueGainEntry: t,
                RoguelikeInfo: ModelManager_1.ModelManager.RoguelikeModel.RogueInfo
            };
        this.Xao.Update(i), e && this.Xao.PlaySequenceByName("Start"), this.GetItem(8)
            .SetUIActive(!t.IsValid)
    }
    RefreshElementPanel() {
        this.ElementPanel.Refresh()
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (2 === e.length || isNaN(Number(e[0]))) {
            var t = this.Xao;
            if (t) {
                if ("All" === e[1]) return [t.GetRootItem(), t.GetRootItem()];
                if ("Sub" === e[1]) {
                    t = this.Xao?.GetSubItem();
                    if (t) return [t, t]
                }
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams",
            e])
    }
}
exports.PhantomSelectView = PhantomSelectView;
//# sourceMappingURL=PhantomSelectView.js.map
