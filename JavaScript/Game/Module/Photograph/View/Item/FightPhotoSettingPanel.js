"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoSettingPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
FightPhotoDropDownItem_1 = require("./FightPhotoDropDownItem");
FightPhotoScrollItem_1 = require("./FightPhotoScrollItem");
FightPhotoSliderItem_1 = require("./FightPhotoSliderItem");
FightPhotoTabPanelBase_1 = require("./FightPhotoTabPanelBase");
class FightPhotoSettingPanel extends FightPhotoTabPanelBase_1.FightPhotoTabPanelBase
{
    constructor()
    {
        super(...arguments);
        this.kKi = new Map
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await this.$D0()
    }
    async $D0()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoSetupConfig();
        if (t)
        {
            var t = [...t].sort((t, e) => t.SortId - e.SortId);
            e = this.GetItem(0);
            i = this.GetItem(1);
            o = this.GetItem(2);
            r = this.GetItem(3);
            a = (i.SetUIActive(!0); o.SetUIActive(!0); r.SetUIActive(!0), []);
            for (const h of t) a.push(this.WD0(h.Id, h.UiType, e, i, o, r));
            await Promise.all(a);
            i.SetUIActive(!1);
            o.SetUIActive(!1);
            r.SetUIActive(!1)
        }
    }
    async WD0(t, e, i, o, r, a)
    {
        let h = void 0;
        switch (e)
        {
            case 1:
                var s = LguiUtil_1.LguiUtil.DuplicateActor(o.GetOwner(), i);
                await (h = new FightPhotoDropDownItem_1.FightPhotoDropDownItem).CreateThenShowByActorAsync(s);
                break;
            case 0:
                s = LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), i);
                await (h = new FightPhotoSliderItem_1.FightPhotoSliderItem).CreateThenShowByActorAsync(s);
                break;
            case 2:
                s = LguiUtil_1.LguiUtil.DuplicateActor(a.GetOwner(), i);
                await (h = new FightPhotoScrollItem_1.FightPhotoScrollItem).CreateThenShowByActorAsync(s)
        }
        h && (h.Initialize(t); this.kKi.set(t, h))
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        for (const t of this.kKi.values()) t.Destroy();
        this.kKi.clear()
    }
}
exports.FightPhotoSettingPanel = FightPhotoSettingPanel;
//# sourceMappingURL=FightPhotoSettingPanel.js.map
