"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HelpView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    Paragraph_1 = require("./Paragraph"),
    HelpStylizeDefine_1 = require("./Stylize/HelpStylizeDefine");
class HelpView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.cti = new Array, this.GetExtraPopFrameType = e => {
            if (e) {
                e = ConfigManager_1.ConfigManager.HelpConfig.GetHelpContentInfoByGroupId(e);
                if (0 < e.length) return HelpStylizeDefine_1.helpStylizeType2PopFrameType[e[0].Style]
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1), this.AU()
    }
    AU() {
        var e = this.OpenParam,
            r = ConfigManager_1.ConfigManager.HelpConfig.GetHelpContentInfoByGroupId(e);
        if (0 < r.length) {
            this.GetText(0)
                .ShowTextNew(r[0].Title);
            var a, s = r.length,
                n = (this.cti.forEach(e => {
                    e.SetActive(!1)
                }), this.GetItem(2)),
                l = this.GetItem(1);
            let t = 0;
            for (let i = 0; i < s; i++) {
                let e = void 0;
                t > this.cti.length - 1 ? (a = LguiUtil_1.LguiUtil.CopyItem(n, l), e = new Paragraph_1
                        .Paragraph(a.GetOwner()), this.cti.push(e)) : e = this.cti[t], e.Refresh(r[i]), e
                    .SetActive(!0), t++
            }
        }
    }
    OnGetTimeDilation() {
        var e = this.OpenParam;
        return ConfigManager_1.ConfigManager.HelpConfig.GetHelpContentInfoByGroupId(e)[0].TimeDilation
    }
}
exports.HelpView = HelpView;
//# sourceMappingURL=HelpView.js.map
