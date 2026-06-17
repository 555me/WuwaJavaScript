"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffConclusionClueInfo = exports.SheriffMainConclusionInfo = void 0;
const UE = require("ue"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SheriffMainConclusionInfo extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(i) {
        super(), this.Proxy = i, this.LT0 = void 0, this.wT0 = () => new SheriffConclusionClueInfo
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.LT0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.wT0)
    }
    Refresh(i, e, t) {
        var r = ConfigManager_1.ConfigManager.SheriffConfig.GetQuestionById(i),
            s = this.Proxy.GetConclusionKey(i),
            r = PublicUtil_1.PublicUtil.GetConfigTextByKey(`ReasoningQuestion_${r.Id}_QuestionDesc`),
            i = this.Proxy.GetQuestionList()
            .indexOf(i),
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "Inference_Desc_" + (27 + i), r),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s), this.Proxy.GetClueRecords(i));
        this.LT0.RefreshByData(r, void 0, !0)
    }
}
exports.SheriffMainConclusionInfo = SheriffMainConclusionInfo;
class SheriffConclusionClueInfo extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    Refresh(i, e, t) {
        i = ConfigManager_1.ConfigManager.SheriffConfig.GetClueConfigById(i);
        i && this.SetTextureByPath(i.Icon, this.GetTexture(0))
    }
}
exports.SheriffConclusionClueInfo = SheriffConclusionClueInfo;
//# sourceMappingURL=SheriffMainConclusionInfo.js.map
