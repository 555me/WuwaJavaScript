"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeRoleSelectPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoguelikeDefine_1 = require("../../Define/RoguelikeDefine"),
    RoguelikeRoleSelectItem_1 = require("./RoguelikeRoleSelectItem");
class RoguelikeRoleSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.S2C = [], this.ClickRoleItemFunc = void 0, this.ClickEntranceFunc = void 0,
            this.M2C = () => {
                this.ClickEntranceFunc?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.M2C]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        for (let e = 0; e < RoguelikeDefine_1.ROGUELIKE_FORMATION_COUNT; e++) {
            var t = new RoguelikeRoleSelectItem_1.RoguelikeRoleSelectItem;
            this.S2C.push(t), t.Index = e, t.OnClickRoleCallback = this.ClickRoleItemFunc, i.push(t
                .CreateThenShowByActorAsync(this.GetItem(2 + e)
                    .GetOwner()))
        }
        await Promise.all(i);
        var e = ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel()
            .InstanceId,
            r = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueInstConfig(e)
            .InstIcon,
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        this.SetTextureByPath(r, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e
            .MapName)
    }
    Refresh(e) {
        var i = e.FormationIdList;
        for (let e = 0; e < RoguelikeDefine_1.ROGUELIKE_FORMATION_COUNT; e++) this.S2C[e].Refresh(i[e])
    }
    ShowNewUnlockRole(e) {
        this.S2C[0].ShowNewUnlockRole(e)
    }
}
exports.RoguelikeRoleSelectPanel = RoguelikeRoleSelectPanel;
//# sourceMappingURL=RoguelikeRoleSelectPanel.js.map
