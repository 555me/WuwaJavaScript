"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoDropDownItem = void 0;
const UE = require("ue"),
    PhotoDropDownById_1 = require("../../../../../Core/Define/ConfigQuery/PhotoDropDownById"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CommonDropDown_1 = require("../../../Common/DropDown/CommonDropDown"),
    OneTextDropDownItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextDropDownItem"),
    OneTextTitleItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextTitleItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FightPhotoSetupBase_1 = require("./FightPhotoSetupBase");
class FightPhotoDropDownItem extends FightPhotoSetupBase_1.FightPhotoSetupBase {
    constructor() {
        super(...arguments), this.hbi = void 0, this.g8e = e => {
                return new LguiUtil_1.TableTextArgNew(e.TextId)
            }, this.ELt = (e, t) => {
                this.OnSetupValueChange(e)
            }, this.m8e = e => new OneTextDropDownItem_1.OneTextDropDownItem(e), this.c8e = e =>
            new OneTextTitleItem_1.OneTextTitleItem(e)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.hbi = new CommonDropDown_1.CommonDropDown(this.GetItem(0), this.m8e, this.c8e), await this.hbi
            .Init(), this.hbi.SetOnSelectCall(this.ELt)
    }
    Refresh() {
        this.SetupConfig && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), this.SetupConfig.Name), this
            ._bi())
    }
    _bi() {
        var e = [];
        for (const i of this.SetupConfig.DropDownList) {
            var t = PhotoDropDownById_1.configPhotoDropDownById.GetConfig(i);
            t && e.push(t)
        }
        var o = ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoSetupOption(this.SetupConfig.Id) ??
            this.SetupConfig.DefaultDropDownIndex;
        this.hbi.InitScroll(e, this.g8e, o)
    }
}
exports.FightPhotoDropDownItem = FightPhotoDropDownItem;
//# sourceMappingURL=FightPhotoDropDownItem.js.map
