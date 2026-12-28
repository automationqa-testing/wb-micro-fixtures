using Calc;
using NUnit.Framework;

namespace Calc.Tests;

public class CalculatorTests
{
    [Test] public void Add() => Assert.That(Calculator.Add(2, 3), Is.EqualTo(5));
    [Test] public void Subtract() => Assert.That(Calculator.Subtract(5, 3), Is.EqualTo(2));
    [Test] public void Multiply() => Assert.That(Calculator.Multiply(4, 3), Is.EqualTo(12));
    [Test] public void IsPositive()
    {
        Assert.That(Calculator.IsPositive(1), Is.True);
        Assert.That(Calculator.IsPositive(0), Is.False);
        Assert.That(Calculator.IsPositive(-1), Is.False);
    }
    [Test] public void Max()
    {
        Assert.That(Calculator.Max(2, 7), Is.EqualTo(7));
        Assert.That(Calculator.Max(7, 2), Is.EqualTo(7));
    }
    [Test] public void Divide() => Assert.That(Calculator.Divide(8, 2), Is.EqualTo(4));
    [Test] public void DivideByZero() => Assert.Throws<DivideByZeroException>(() => Calculator.Divide(1, 0));
}
