"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalOptionItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    PersonalTipsById_1 = require("../../../../Core/Define/ConfigQuery/PersonalTipsById"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    PersonalOptionController_1 = require("../Model/PersonalOptionController");
class PersonalOptionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(r) {
        super(), this.LVi = 0, this.Tbt = void 0, this.jbe = r => {
            this.Tbt = PersonalOptionController_1.PersonalOptionController.GetOptionFunc(this.LVi), this
                .Tbt()
        }, r && this.CreateThenShowByActor(r.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UISpriteTransition],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    Refresh(r, e, o) {
        this.LVi = r;
        var t, r = PersonalTipsById_1.configPersonalTipsById.GetConfig(this.LVi);
        r ? (this.GetText(1)
                .ShowTextNew(r.Description), t = this.GetUiSpriteTransition(2), this.SetSpriteTransitionByPath(r
                    .IconPath, t), r.RedDotName !== StringUtils_1.EMPTY_STRING && RedDotController_1
                .RedDotController.BindRedDot(r.RedDotName, this.GetItem(3))) : Log_1.Log.CheckError() && Log_1
            .Log.Error("Role", 43, "个性化弹窗配置找不到,id为", ["config!.Id", r.Id])
    }
    OnBeforeDestroy() {
        var r = PersonalTipsById_1.configPersonalTipsById.GetConfig(this.LVi);
        r ? r.RedDotName !== StringUtils_1.EMPTY_STRING && RedDotController_1.RedDotController.UnBindGivenUi(r
            .RedDotName, this.GetItem(3)) : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 43,
            "个性化弹窗配置找不到,id为", ["config!.Id", r.Id])
    }
}
exports.PersonalOptionItem = PersonalOptionItem;
//# sourceMappingURL=PersonalOptionItem.js.map
