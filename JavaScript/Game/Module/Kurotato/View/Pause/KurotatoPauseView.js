"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoPauseView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
class KurotatoPauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.yOp = new PauseButtonItem,
            this.SOp = new PauseButtonItem, this.MOp = new PauseButtonItem, this.EOp = new PauseButtonItem, this
            .IOp = new PauseButtonItem, this.sZp = () => {
                this.aZp()
            }, this.WP1 = () => {
                UiManager_1.UiManager.OpenView("KurotatoTabMainView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [12, this.WP1]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnRoleSaveStateUpdate, this.sZp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnRoleSaveStateUpdate, this.sZp)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.e7a(), this.yOp.CreateThenShowByActorAsync(this.GetItem(7)
            .GetOwner()), this.SOp.CreateThenShowByActorAsync(this.GetItem(8)
            .GetOwner()), this.MOp.CreateThenShowByActorAsync(this.GetItem(9)
            .GetOwner()), this.EOp.CreateThenShowByActorAsync(this.GetItem(10)
            .GetOwner()), this.IOp.CreateThenShowByActorAsync(this.GetItem(11)
            .GetOwner())])
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    OnStart() {
        this.U5t(), this.QUu(), this.TOp(), this.aZp(), this.LOp()
    }
    U5t() {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
            e = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(e),
            e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.GetRoleSkinId());
        this.SetTextureByPath(e.RoleHeadIconCircle, this.GetTexture(1)), this.GetText(2)
            .SetText(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetRoleLevel()
                .toString())
    }
    QUu() {
        this.GetText(4)
            .SetText(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount()
                .toString())
    }
    TOp() {
        var e = ModelManager_1.ModelManager.KurotatoModel,
            t = ConfigManager_1.ConfigManager.KurotatoConfig,
            i = (this.GetText(5)
                .SetText(e.BattleData.GetBatch() + "/" + e.BattleData.GetMaxBatch()), e.GetCurLevelId()),
            r = e.BattleData.GetBatch();
        let o = 0;
        for (const n of t.GetWaveByLevelId(i) ?? [])
            if (!(n.Wave <= r) && n.IsPowerWave) {
                o = n.Wave;
                break
            } this.GetText(6)
            .SetText(0 < o ? o.toString() : "-")
    }
    LOp() {
        this.yOp.SetClickCb(() => {
            var e;
            void 0 !== ModelManager_1.ModelManager.KurotatoModel.GetRoleSaveInstInfos()[1] ? (e =
                    new ConfirmBoxDefine_1.ConfirmBoxDataNew(509), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(e)) : ControllerHolder_1.ControllerHolder
                .KurotatoController.RequestKurotatoRoleRecord()
        }), this.MOp.SetClickCb(() => {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoReChallenge(!0)
        }), this.EOp.SetClickCb(() => {
            ModelManager_1.ModelManager.KurotatoModel.BattleData.GetBatch() <= 1 ? ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("KurotatoSaveLockedTip") :
                ControllerHolder_1.ControllerHolder.KurotatoController.LeaveInstanceDungeon()
        }), this.IOp.SetClickCb(() => {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoSettlement()
        })
    }
    aZp() {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId(),
            e = 3 === ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(e)
            ?.Difficulty,
            t = ModelManager_1.ModelManager.KurotatoModel.GetRoleSaveState(),
            i = t === Protocol_1.Aki.Protocol.tXp.Proto_NotSaved,
            t = t === Protocol_1.Aki.Protocol.tXp.Proto_ClientSaved || t === Protocol_1.Aki.Protocol.tXp
            .Proto_ServerSaved;
        this.yOp.GetRootItem()
            ?.SetUIActive(i && e), this.SOp.GetRootItem()
            ?.SetUIActive(t && e)
    }
}
exports.KurotatoPauseView = KurotatoPauseView;
class PauseButtonItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.adC = void 0, this.eTt = () => {
            this.adC?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.eTt]
        ]
    }
    SetClickCb(e) {
        this.adC = e
    }
}
//# sourceMappingURL=KurotatoPauseView.js.map
