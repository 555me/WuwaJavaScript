"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdmissionStudentCardView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    VAR_TEXTURE = "3_0入学拍照头像",
    VAR_ADDRESS = "3_0入学联系地址",
    FEMALE = "_F",
    MALE = "_M",
    UNKNOWN_BIRTHDAY = "StudentCard_Birthday_Unknow";
class AdmissionStudentCardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = new Array,
            i = (this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(
                this.GetItem(0)
                .GetOwner())), this.Qyi.SetCloseCallBack(() => {
                this.CloseMe()
            }), ModelManager_1.ModelManager.WorldModel.GetWorldStateGeneric(VAR_TEXTURE));
        if (i) {
            i = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? i + MALE : i + FEMALE, i =
                CommonParamById_1.configCommonParamById.GetStringConfig(i);
            if (i) {
                const o = new CustomPromise_1.CustomPromise;
                e.push(o.Promise), ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.Texture2D, e => {
                    e && this.GetTexture(2)
                        .SetTexture(e), o.SetResult()
                })
            }
        }
        var i = ModelManager_1.ModelManager.WorldModel.GetWorldStateGeneric(VAR_ADDRESS),
            i = i ? CommonParamById_1.configCommonParamById.GetStringConfig(i) : void 0,
            i = (i && this.GetText(6)
                .ShowTextNew(i), ModelManager_1.ModelManager.PersonalModel.GetBirthday()),
            r = (0 < i ? (r = Math.floor(i / 100), i = i % 100, r = ConfigManager_1.ConfigManager.PersonalConfig
                    .GetBirthLocalText(r, 1), i = ConfigManager_1.ConfigManager.PersonalConfig
                    .GetBirthLocalText(i, 0), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(5), "BirthDay", r,
                        i)) : this.GetText(5)
                .ShowTextNew(UNKNOWN_BIRTHDAY), ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerName());
        this.GetText(3)
            .SetText(r), await Promise.all(e)
    }
}
exports.AdmissionStudentCardView = AdmissionStudentCardView;
//# sourceMappingURL=AdmissionStudentCardView.js.map
