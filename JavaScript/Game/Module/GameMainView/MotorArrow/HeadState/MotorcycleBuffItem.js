"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleBuffItem = exports.MotorcycleBattleBuff = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SHOW_DURATION = 2e3;
class MotorcycleBattleBuff extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ySn = void 0, this.qGg = void 0, this.$pt = void 0, this.IsFree = !0, this
            .IsUp = !1, this.CloseTime = 0, this.yB = Vector_1.Vector.Create(0, 0, 0)
    }
    GetResourceId() {
        return "MotorcycleBattleBuff"
    }
    CreateHeadStateView(e, t) {
        var i = this.GetResourceId(),
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i),
            i = (this.CreateByPathAsync(i, e, !0), this.ySn = t, CommonParamById_1.configCommonParamById
                .GetIntArrayConfig("MotorBuffItemOffset"));
        i && 3 <= i.length && this.yB.Set(i[0] ?? 0, i[1] ?? 0, i[2] ?? 0)
    }
    UpdateBuffInfo(e) {
        this.ySn = e, this.qGg && this.qGg.SetDesc(this.ySn)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.qGg = new MotorcycleBuffItem, await this.qGg
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.ySn && this.qGg.SetDesc(this.ySn)
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.$pt.StopPlayingSequence(), this.$pt.PlaySequencePurely("Start", !1), this.IsFree = !1, this
            .IsUp = !1, this.CloseTime = Time_1.Time.WorldTime + SHOW_DURATION, this.RefreshHeadStateRotation()
    }
    SetUp() {
        this.IsUp = !0, this.$pt.StopPlayingSequence(), this.$pt.PlaySequencePurely("Up", !1)
    }
    async OnBeforeHideAsync() {
        var e = this.IsUp ? "UpClose" : "Close";
        await this.$pt.PlaySequenceAsync(e, new CustomPromise_1.CustomPromise), this.IsFree = !0
    }
    Tick() {
        var e, t;
        this.IsFree || (Time_1.Time.WorldTime > this.CloseTime && this.SetActive(!1), (e = ModelManager_1
                .ModelManager.SceneTeamModel?.GetCurrentEntity)
            ?.Valid && (e = e.Entity.GetComponent(3)
                .ActorLocationProxy, t = MathUtils_1.MathUtils.CommonTempVector, e.Addition(this.yB, t),
                this.RootItem?.SetUIRelativeLocation(t.ToUeVectorOld())))
    }
    RefreshHeadStateRotation() {
        var e = CameraController_1.CameraController.MainModel.CameraRotator,
            t = MathUtils_1.MathUtils.CommonTempRotator;
        t.Yaw = e.Yaw + 90, t.Roll = e.Pitch - 90, t.Pitch = 0, this.RootItem.SetUIRelativeRotation(t
            .ToUeRotator())
    }
}
exports.MotorcycleBattleBuff = MotorcycleBattleBuff;
class MotorcycleBuffItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText]
        ]
    }
    SetDesc(e) {
        var t = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBuffGateConfigById(e.BuffGateId);
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.DetailDesc, ...e.Desc[1]), e =
            ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightQuality(t.Quality), t =
            ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetCollectionTypeConfigById(t.Type), this
            .SetTextureByPath(t.TextureIcon, this.GetTexture(2)), this.GetSprite(1)
            ?.SetColor(UE.Color.FromHex(e.BgColor)))
    }
}
exports.MotorcycleBuffItem = MotorcycleBuffItem;
//# sourceMappingURL=MotorcycleBuffItem.js.map
