"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopPhotoPreviewView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CoopDefines_1 = require("./CoopDefines");
class CoopPhotoPreviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.Wim = void 0, this.dFe = 0, this.$U = 0, this.lqe =
            void 0, this.lPe = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    OnBeforeCreate() {
        this.Wim = this.OpenParam.ActivityData, this.dFe = this.OpenParam.RoleId, this.$U = this.Wim
            ?.GetRoleMaxLevelTimeStamp(this.dFe) ?? 0
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetCloseCallBack(this.lPe)
    }
    OnBeforeShow() {
        var e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopRoleConfigByRoleId(this.dFe),
            e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? e?.BigPhotoPathM ?? "" : e
            ?.BigPhotoPathF ?? "",
            e = (e && this.SetTextureByPath(e, this.GetTexture(1)), TimeUtil_1.TimeUtil.GetDataFromTimeStamp(
                this.$U)),
            i = ConfigManager_1.ConfigManager.PersonalConfig.GetBirthLocalText(Number(e.Month), 1),
            t = ConfigManager_1.ConfigManager.PersonalConfig.GetBirthLocalText(Number(e.Day), 0),
            o = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("BirthDay"),
            o = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(o, i, t);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), CoopDefines_1.COOP_ROLE_PHOTO, e.Year, o)
    }
}
exports.CoopPhotoPreviewView = CoopPhotoPreviewView;
//# sourceMappingURL=CoopPhotoPreviewView.js.map
