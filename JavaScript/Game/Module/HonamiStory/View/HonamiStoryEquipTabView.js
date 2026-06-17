"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryEquipTabView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    HonamiStoryBackpackPanel_1 = require("./Backpack/HonamiStoryBackpackPanel"),
    HonamiStoryEquipBackpackPanel_1 = require("./Backpack/HonamiStoryEquipBackpackPanel"),
    HonamiStoryInteractController_1 = require("./Backpack/HonamiStoryInteractController");
class HonamiStoryEquipTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.Rgd = void 0, this.BackpackPanel = void 0, this.DragController =
            new HonamiStoryInteractController_1.HonamiStoryInteractController
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.DragController.Init(this.GetItem(3)), this.$Xl(), this.wgd()])
    }
    OnBeforeShow() {
        this.DragController.OnBeforeShow()
    }
    async wgd() {
        var a = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData();
        this.Rgd = new HonamiStoryEquipBackpackPanel_1.HonamiStoryEquipBackpackPanel, this.DragController
            .RegisterPanel(this.Rgd), this.Rgd.RegisterDragController(this.DragController), await this.Rgd
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), await this.Rgd.Init(a)
    }
    async $Xl() {
        var a = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1);
        this.BackpackPanel = new HonamiStoryBackpackPanel_1.HonamiStoryBackpackPanel, this.DragController
            .RegisterPanel(this.BackpackPanel), this.BackpackPanel.RegisterDragController(this.DragController),
            await this.BackpackPanel.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), await this.BackpackPanel.Init(a)
    }
    GetGuideUiItemAndUiItemForShowEx(a) {
        var e;
        if (0 !== a.length) return "RolePanel" === (e = a[0]) || "Equips" === e || "AddBtn" === e ||
            "UpdateBtn" === e ? this.Rgd?.GetGuideUiItemAndUiItemForShowEx(a) : "BtnSell" === e ||
            "ToggleSelect" === e || "BtnReset" === e ? this.BackpackPanel?.GetGuideUiItemAndUiItemForShowEx(
                a) : void 0
    }
}
exports.HonamiStoryEquipTabView = HonamiStoryEquipTabView;
//# sourceMappingURL=HonamiStoryEquipTabView.js.map
