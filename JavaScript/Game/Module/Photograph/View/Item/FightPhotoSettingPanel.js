"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoSettingPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FightPhotoDropDownItem_1 = require("./FightPhotoDropDownItem"),
    FightPhotoScrollItem_1 = require("./FightPhotoScrollItem"),
    FightPhotoSliderItem_1 = require("./FightPhotoSliderItem");
class FightPhotoSettingPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.kKi = new Map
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
        await this.$D0()
    }
    async $D0() {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoSetupConfig();
        if (t) {
            var e = this.GetItem(0),
                i = this.GetItem(1),
                o = this.GetItem(2),
                r = this.GetItem(3),
                a = (i.SetUIActive(!0), o.SetUIActive(!0), r.SetUIActive(!0), []);
            for (const s of t) a.push(this.WD0(s.Id, s.UiType, e, i, o, r));
            await Promise.all(a), i.SetUIActive(!1), o.SetUIActive(!1), r.SetUIActive(!1)
        }
    }
    async WD0(t, e, i, o, r, a) {
        let s = void 0;
        switch (e) {
            case 1:
                var h = LguiUtil_1.LguiUtil.DuplicateActor(o.GetOwner(), i);
                await (s = new FightPhotoDropDownItem_1.FightPhotoDropDownItem)
                .CreateThenShowByActorAsync(h);
                break;
            case 0:
                h = LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), i);
                await (s = new FightPhotoSliderItem_1.FightPhotoSliderItem)
                .CreateThenShowByActorAsync(h);
                break;
            case 2:
                h = LguiUtil_1.LguiUtil.DuplicateActor(a.GetOwner(), i);
                await (s = new FightPhotoScrollItem_1.FightPhotoScrollItem)
                .CreateThenShowByActorAsync(h)
        }
        s && (s.Initialize(t), this.kKi.set(t, s))
    }
    OnBeforeDestroy() {
        for (const t of this.kKi.values()) t.Destroy();
        this.kKi.clear()
    }
}
exports.FightPhotoSettingPanel = FightPhotoSettingPanel;
//# sourceMappingURL=FightPhotoSettingPanel.js.map
