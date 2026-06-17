"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseTalentTreeDetailPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    TrapDefenseDefine_1 = require("../../TrapDefenseDefine");
class TrapDefenseTalentTreeDetailPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.SelectedNode;
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(1), TrapDefenseDefine_1.trapDefenseTalentTreeTypeNames[e.Type]), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(5), e.Desc), this.SetSpriteByPath(e.IconBig, this
                .GetSprite(2), !1))
    }
}
exports.TrapDefenseTalentTreeDetailPanel = TrapDefenseTalentTreeDetailPanel;
//# sourceMappingURL=TrapDefenseTalentTreeDetailPanel.js.map
