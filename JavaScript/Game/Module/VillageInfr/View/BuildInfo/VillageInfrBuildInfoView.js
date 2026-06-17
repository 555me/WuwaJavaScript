"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrBuildInfoView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    VillageInfrController_1 = require("../../VillageInfrController"),
    VillageInfrBuildPanel_1 = require("./VillageInfrBuildPanel");
class VillageInfrBuildInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.r_u = 0, this.tJl = 0, this.Qyi = new PopupCaptionItem_1.PopupCaptionItem,
            this.V7C = new VillageInfrBuildPanel_1.VillageInfrBuildPanel, this.H7C = new ChatItem, this.CEf =
            void 0, this.K7C = () => {
                this.CEf?.(), this.CloseMe()
            }, this._5e = () => {
                this.CEf?.(), this.CloseMe()
            }, this.Bn = e => {
                this.OpenParam = e, this.tPf(), this.FEp(), this.Y7C(), this.z7C(), this.V7C.Refresh(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.K7C],
            [2, this._5e]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrMainViewOnSelect, this.Bn),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseVillageInfrBuildInfoView, this.K7C),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageInfrMissionItemClick, this.K7C)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageInfrMainViewOnSelect, this.Bn),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseVillageInfrBuildInfoView, this.K7C)
    }
    async OnBeforeStartAsync() {
        this.tPf(), await Promise.all([this.e7a(), this.Q7C(), this.X7C()])
    }
    tPf() {
        var e = this.OpenParam;
        this.tJl = e.SelectType, this.r_u = e.SelectId, this.CEf = e.CloseCb
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner()), await this.FEp(), this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    async FEp() {
        let e = [];
        e = 1 === this.tJl ? [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u)
            ?.Requirement.keys() ?? []
        ] : [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrLevel(this.r_u)
            ?.Requirement.keys() ?? []
        ], await this.Qyi.SetCurrencyItemList(e)
    }
    async Q7C() {
        await this.V7C.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner(), this.OpenParam)
    }
    async X7C() {
        await this.H7C.CreateThenShowByActorAsync(this.GetItem(5)
            .GetOwner())
    }
    OnStart() {
        this.GetButton(0)
            .RootUIComp.SetUIActive(!1), this.Y7C(), this.z7C()
    }
    Y7C() {
        const t = ModelManager_1.ModelManager.VillageInfrModel;
        this.V7C.SetBottomBtnClickCb(() => {
            var e;
            this.CEf?.(), this.CloseMe(), 1 === this.tJl ? (e = ConfigManager_1.ConfigManager
                .VillageInfrConfig.GetInfrTreeBuild(this.r_u), t.GetTreeIsUnlock(this.r_u) ? (t
                    .GetCanTreeLevelUp(this.r_u) || t.GetTreeIsComplete(this.r_u) ||
                    VillageInfrController_1.VillageInfrController
                    .RequestInfrV2ManualSwitchTraceTree(this.r_u), SkipTaskManager_1.SkipTaskManager
                    .RunByConfigId(e.JumpId)) : SkipTaskManager_1.SkipTaskManager.RunByConfigId(e
                    .LockJumpId)) : SkipTaskManager_1.SkipTaskManager.RunByConfigId(
                CommonParamById_1.configCommonParamById.GetIntConfig("VillageInfrLevelAccessPath"))
        })
    }
    z7C(e = !1) {
        var t = ConfigManager_1.ConfigManager.VillageInfrConfig.GetPopupMsgAll();
        const i = this.J7C();
        let s = [];
        (s = 1 === this.tJl ? t.filter(e => e.Type === i && e.TreeId === this.r_u) : t.filter(e => e.Type ===
            i))
        .length <= 0 ? this.H7C.SetShow(!1) : (this.H7C.SetShow(!0, !e), t = s[Math.floor(Math.random() * s
            .length)], this.H7C.Refresh({
            HeadTexture: t.HeadTexturePath,
            Chat: t.Text
        }))
    }
    J7C() {
        var e, t = ModelManager_1.ModelManager.VillageInfrModel;
        return 1 === this.tJl ? (e = t.GetTreeData(this.r_u))
            ?.Status === Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusLock ? 1 : e?.Status === Protocol_1.Aki
            .Protocol.d8C.Proto_InfrV2StatusProgress ? t.GetCanTreeLevelUp(this.r_u) ? 3 : 2 : e?.Status ===
            Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusComplete ? 4 : 1 : t.GetVillageLevel() >=
            ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel() ? 7 : t.GetCanVillageLevelUp() ?
            6 : 5
    }
    SetCloseCallBack(e) {
        this.CEf = e
    }
}
exports.VillageInfrBuildInfoView = VillageInfrBuildInfoView;
class ChatItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Hea = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(e) {
        this.SetTextureByPath(e.HeadTexture, this.GetTexture(0)), this.GetText(1)
            .ShowTextNew(e.Chat)
    }
    SetShow(e, t = !0) {
        this.RootItem.SetUIActive(e), t && (this.Hea?.StopCurrentSequence(), e ? this.Hea
            ?.PlayLevelSequenceByName("Start") : this.Hea?.PlayLevelSequenceByName("Close"))
    }
}
//# sourceMappingURL=VillageInfrBuildInfoView.js.map
