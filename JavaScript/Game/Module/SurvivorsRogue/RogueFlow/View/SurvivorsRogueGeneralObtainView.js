"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueGeneralObtainView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SurvivorsRogueCardObtainItem_1 = require("../../Card/SurvivorsRogueCardObtainItem"),
    SurvivorsRogueViewBase_1 = require("./Components/SurvivorsRogueViewBase");
class SurvivorsRogueGeneralObtainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CommandIncId = 0, this.Command = void 0, this.CardList = void 0, this.qwd =
            void 0, this.Gwd = void 0, this.Fwd = 0, this.OnGoodsSelected = void 0, this.OnSeqStartFinished =
            void 0, this.L1i = () => {
                if (this.Gwd) {
                    switch (this.Gwd.ChooseData.ObtainMode) {
                        case 0:
                            this.Command.SelectIds = [this.Fwd];
                            break;
                        case 1:
                            var i = this.Gwd.GoodsList.map(i => i.VTd.w5n);
                            this.Command.SelectIds = i
                    }
                    this.Command.Execute()
                }
            }, this.u6d = () => {
                this.OnSeqStartFinished?.()
            }, this.Y5i = () => {
                var i = new SurvivorsRogueCardObtainItem_1.SurvivorsRogueCardObtainItem;
                return i.BindOnStateChangeCallback(this.Nwd), i.BindOnCanExecuteChangeCallback(this.LPt), i
            }, this.Nwd = (i, e) => {
                1 === e && this.Vwd(!0), this.jwd(), 0 === this.Gwd.ChooseData.ObtainMode && (this.Fwd = i
                    .IncId ?? 0, this.OnGoodsSelected?.(this.Fwd, !0))
            }, this.LPt = (i, e) => {
                if (this.Gwd) switch (this.Gwd.ChooseData.ObtainMode) {
                    case 0:
                        return 1 !== e;
                    case 1:
                        return !1
                }
                return !1
            }, this.Hwd = i => {
                var e = ModelManager_1.ModelManager.SurvivorsRogueModel.CommandQueue.GetCommandByIncId(i);
                if (e) switch (e.Type) {
                    case 0:
                    case 1:
                    case 2:
                    case 6:
                        this.Command.BindView(void 0), this.OnGoodsSelected = void 0, this
                            .OnSeqStartFinished = void 0, this.CommandIncId = i, this.Command = e, this
                            .Refresh(), this.Command.BindView(this), this.UiViewSequence
                            .HasSequenceNameInPlaying("Switch") ? this.UiViewSequence.ReplaySequence(
                                "Switch") : this.UiViewSequence.PlaySequence("Switch")
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.L1i]
        ]
    }
    CloseView() {
        this.CloseMe()
    }
    async OnBeforeStartAsync() {
        var i;
        this.CommandIncId = this.OpenParam.CommandIncId, this.CommandIncId ? !(i = ModelManager_1.ModelManager
                .SurvivorsRogueModel.CommandQueue.GetCommandByIncId(this.CommandIncId)) || (this.Command = i,
                i = [], this.CardList = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.Y5i,
                    void 0, !0), this.qwd = new SurvivorsRogueViewBase_1.SurvivorsRogueViewBase, i.push(this.qwd
                    .CreateThenShowByActorAsync(this.GetItem(0)
                        .GetOwner())), await Promise.all(i), await this.Z$1(), this.Command.AfterDelete) ? this
            .CloseMe() : (this.Command.BindView(this), this.UiViewSequence.AddSequenceFinishEvent("Start", this
                .u6d)) : Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 37,
                "[SurvivorsRogue] 界面打开时缺少CommandIncId")
    }
    OnBeforeCreate() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRebindCommandView, this.Hwd)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.SurvivorsRebindCommandView, this.Hwd) ||
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRebindCommandView, this.Hwd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRebindCommandView, this.Hwd)
    }
    OnBeforeDestroy() {
        this.Command?.BindView(void 0)
    }
    jwd() {
        this.Fwd && (this.CardList.GetLayoutItemByKey(this.Fwd)
            ?.SetSelected(!1, !1, !0), this.OnGoodsSelected?.(this.Fwd, !1)), this.Fwd = 0
    }
    Vwd(i) {
        this.GetButton(3)
            .SetSelfInteractive(i)
    }
    Refresh() {
        var i = new UiAsyncTask_1.UiAsyncTask("SurvivorsRogueGeneralObtainView.Refresh", async () => {
            await this.OpenPromise?.Promise, await this.Z$1()
        });
        this.RunAsyncTask(i)
    }
    GetRoleStatePanel() {
        return this.qwd.RoleStatePanel
    }
    async Z$1() {
        var i = this.Command.GetViewInfo();
        if (i) {
            switch (this.Gwd = i, this.qwd.CaptionItem?.SetTitleByTextIdAndArgNew(i.CaptionId), this.qwd
                .SetMainTitle(i.TitleId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i.ButtonId),
                await this.CardList.RefreshByDataAsync(i.GoodsList), this.Gwd.ChooseData.ObtainMode) {
                case 0:
                    this.Vwd(!1);
                    break;
                case 1:
                    this.Vwd(!0)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRoguePopViewRefresh, this.Command
                .Type)
        }
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if (0 !== i.length && "WeaponEvolve" === i[0])
            for (const e of this.CardList?.GetLayoutItemList() ?? [])
                if (e.HasBondInfo()) return e.GetGuideUiItemAndUiItemForShowEx(i)
    }
}
exports.SurvivorsRogueGeneralObtainView = SurvivorsRogueGeneralObtainView;
//# sourceMappingURL=SurvivorsRogueGeneralObtainView.js.map
