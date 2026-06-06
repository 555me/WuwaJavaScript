"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleOverviewTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoAttributePanel_1 = require("./KurotatoAttributePanel");
class KurotatoRoleOverviewTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.G1c = new KurotatoAttributePanel_1.KurotatoAttributePanel
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIVerticalLayout],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.MdC()])
    }
    async MdC() {
        await this.G1c.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnStart() {
        this.oEt(), this.U5t()
    }
    oEt() {
        var e = ModelManager_1.ModelManager.KurotatoModel,
            t = ConfigManager_1.ConfigManager.KurotatoConfig,
            a = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(e.GetRoleId()),
            i = e.BattleData.GetRoleLevel(),
            r = e.BattleData.GetRoleExp(),
            e = t.GetLevelConfig(e.GetCurLevelId()),
            s = t.GetMaxLevel(e.ActivityId),
            n = t.GetExpByLevel(i, e.ActivityId),
            o = this.GetSprite(0);
        s <= i ? o.SetFillAmount(1) : (s = t.GetExpByLevel(i + 1, e.ActivityId), o.SetFillAmount((r - n) / (s - n))), this.GetText(1).SetText(i.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), a.Desc, a.DescParams)
    }
    U5t() {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetRoleId(),
            e = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(e),
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.RelatedCharacterId);
        this.SetTextureByPath(t.RolePortrait, this.GetTexture(3)), this.GetText(4).ShowTextNew(e.Name)
    }
}
exports.KurotatoRoleOverviewTabView = KurotatoRoleOverviewTabView;
//# sourceMappingURL=KurotatoRoleOverviewTabView.js.map