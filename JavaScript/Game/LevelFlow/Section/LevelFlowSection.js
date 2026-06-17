"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowSection = void 0;
class LevelFlowSection
{

    constructor(t, s)
    {

        this.SectionId = 0;
        this.XIt = [];
        this.Arm = [];
        this.VXd = new Set;
        this.d_u = void 0;
        this.Drm = void 0;
        this.jXd = (t, s) =>
        {

            s ? (t.Exit(); this.VXd.delete(t); 0 === this.VXd.size && this.d_u(this, !0)) : this.d_u(this, !1)
        };
        this.Urm = (t, s) =>
        {

            if (s)
            {

                if (t.Exit(); this.VXd.delete(t); 0 === this.VXd.size)
                {

                    for (const t of this.Arm) t.Reset();
                    this.Drm(this, !0)
                }
            }
            else this.Drm(this, !1)
        };
        this.Arm = s;
        this.SectionId = LevelFlowSection.f_r++;
        this.XIt = t
    }
    BindCompleteCallBack(t)
    {

        this.d_u = t
    }
    BindResetCompleteCallBack(t)
    {

        this.Drm = t
    }
    Enter()
    {

        this.VXd.clear();
        for (const t of this.XIt) this.VXd.add(t), t.BindCompleteCallBack(this.jXd);
        for (const s of this.VXd) s.Enter()
    }
    Tick(t)
    {

        for (const s of this.VXd) s.Tick(t)
    }
    Exit()
    {

        for (const t of this.XIt) t.Exit();
        this.VXd.clear();
        this.XIt.length = 0;
        this.d_u = void 0
    }
    Reset()
    {

        for (const t of this.XIt) t.Reset();
        this.VXd.clear();
        for (const s of this.Arm) this.VXd.add(s);
        for (const i of this.Arm) i.BindCompleteCallBack(this.Urm), i.Enter()
    }
}(exports.LevelFlowSection = LevelFlowSection).f_r = 0;
//# sourceMappingURL=LevelFlowSection.js.map
